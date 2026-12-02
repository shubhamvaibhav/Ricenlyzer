"""Train EfficientNet-B0 from an imagefolder dataset and export best.onnx.

Download/prepare the Hugging Face dataset first with prepare_dataset.py. It must
contain train/validation/test folders with one folder per exact class name.
"""
from pathlib import Path
import json, argparse, copy, random
import numpy as np
import torch
from torch import nn
from torch.utils.data import DataLoader
from torchvision import datasets, transforms, models
from torchvision.transforms import InterpolationMode
from sklearn.metrics import f1_score, classification_report, confusion_matrix
from scipy.optimize import minimize_scalar

CLASSES=json.loads((Path(__file__).parents[1]/'model/class_names.json').read_text())
MEAN=(.485,.456,.406); STD=(.229,.224,.225)
def main():
 p=argparse.ArgumentParser();p.add_argument('--data',default='data/rice');p.add_argument('--epochs',type=int,default=20);p.add_argument('--min-epochs',type=int,default=15);p.add_argument('--batch-size',type=int,default=32);p.add_argument('--patience',type=int,default=5);p.add_argument('--seed',type=int,default=42);a=p.parse_args();root=Path(a.data)
 random.seed(a.seed);np.random.seed(a.seed);torch.manual_seed(a.seed)
 aug=transforms.Compose([transforms.RandomResizedCrop(224,scale=(.65,1)),transforms.RandomHorizontalFlip(),transforms.RandomVerticalFlip(),transforms.ColorJitter(.25,.25,.2,.05),transforms.RandomRotation(25),transforms.RandomAffine(0,translate=(.08,.08),shear=8),transforms.ToTensor(),transforms.Normalize(MEAN,STD)])
 plain=transforms.Compose([transforms.Resize(256,interpolation=InterpolationMode.BICUBIC),transforms.CenterCrop(224),transforms.ToTensor(),transforms.Normalize(MEAN,STD)])
 sets={s:datasets.ImageFolder(root/s,transform=(aug if s=='train' else plain)) for s in ('train','validation','test')}
 for split,ds in sets.items():
  if set(ds.classes)!=set(CLASSES): raise ValueError(f'{split} class folders must exactly match class_names.json; got {ds.classes}')
  mapping={name:i for i,name in enumerate(CLASSES)}
  ds.samples=[(path,mapping[ds.classes[target]]) for path,target in ds.samples]
  ds.targets=[target for _,target in ds.samples]
 counts=torch.bincount(torch.tensor(sets['train'].targets),minlength=len(CLASSES)).float(); weights=(counts.sum()/(len(CLASSES)*counts.clamp_min(1))).to('cuda' if torch.cuda.is_available() else 'cpu')
 device=weights.device; loaders={s:DataLoader(ds,batch_size=a.batch_size,shuffle=s=='train',num_workers=4,pin_memory=device.type=='cuda') for s,ds in sets.items()}
 model=models.efficientnet_b0(weights=models.EfficientNet_B0_Weights.DEFAULT);model.classifier[1]=nn.Linear(model.classifier[1].in_features,len(CLASSES));model.to(device)
 opt=torch.optim.AdamW(model.parameters(),lr=2e-4,weight_decay=1e-4);lossfn=nn.CrossEntropyLoss(weight=weights);best=0;stale=0;best_state=copy.deepcopy(model.state_dict());out=Path(__file__).parents[1]/'model';out.mkdir(exist_ok=True)
 for epoch in range(a.epochs):
  model.train();
  for x,y in loaders['train']:
   x,y=x.to(device),y.to(device);opt.zero_grad();loss=lossfn(model(x),y);loss.backward();opt.step()
  model.eval();ys=[];ps=[]
  with torch.no_grad():
   for x,y in loaders['validation']:
    z=model(x.to(device)).argmax(1).cpu();ys.extend(y.tolist());ps.extend(z.tolist())
  acc=sum(x==y for x,y in zip(ys,ps))/max(1,len(ys));f1=f1_score(ys,ps,average='macro');print(f'epoch={epoch+1} val_acc={acc:.4f} val_macro_f1={f1:.4f}')
  if f1>best:best=f1;stale=0;best_state=copy.deepcopy(model.state_dict());torch.save(best_state,out/'best.pt')
  else:stale+=1
  if epoch+1>=min(a.min_epochs,a.epochs) and stale>=a.patience:break
 model.load_state_dict(best_state);model.eval();x=torch.zeros(1,3,224,224,device=device);torch.onnx.export(model,x,out/'best.onnx',input_names=['input'],output_names=['logits'],dynamic_axes={'input':{0:'batch'},'logits':{0:'batch'}},opset_version=17)
 val_logits=[];val_labels=[]
 with torch.no_grad():
  for x,y in loaders['validation']:
   val_logits.append(model(x.to(device)).cpu());val_labels.append(y)
  test_logits=[];test_labels=[]
  for x,y in loaders['test']:
   test_logits.append(model(x.to(device)).cpu());test_labels.append(y)
 val_logits=torch.cat(val_logits);val_labels=torch.cat(val_labels)
 # Fit one scalar on validation only; test scores remain held out.
 def val_nll(temp):return nn.functional.cross_entropy(val_logits/temp,val_labels).item()
 temperature=float(minimize_scalar(val_nll,bounds=(.05,10.0),method='bounded').x)
 logits=torch.cat(test_logits).numpy();ys=torch.cat(test_labels).numpy();probs=torch.softmax(torch.tensor(logits)/temperature,dim=1).numpy();ps=probs.argmax(axis=1)
 test_acc=float((ps==ys).mean());test_f1=float(f1_score(ys,ps,average='macro'))
 confidence=probs.max(axis=1);correct=(ps==ys);ece=0.0
 for lower in [i/10 for i in range(10)]:
  upper=lower+.1;mask=(confidence>=lower)&((confidence<upper) if upper<1 else (confidence<=upper))
  if mask.any():ece+=float(mask.mean())*abs(float(correct[mask].mean())-float(confidence[mask].mean()))
 one_hot=np.eye(len(CLASSES))[ys];brier=float(((probs-one_hot)**2).sum(axis=1).mean())
 report=classification_report(ys,ps,labels=list(range(len(CLASSES))),target_names=CLASSES,output_dict=True,zero_division=0)
 metrics={'test_accuracy':test_acc,'test_macro_f1':test_f1,'test_ece_10_bins':ece,'test_multiclass_brier':brier,'calibration_temperature_fit_on_validation':temperature,'per_class':{name:report[name] for name in CLASSES},'confusion_matrix':confusion_matrix(ys,ps,labels=list(range(len(CLASSES)))).tolist(),'classes':CLASSES}
 (out/'test_metrics.json').write_text(json.dumps(metrics,indent=2))
 prep={'size':224,'mean':list(MEAN),'std':list(STD),'color':'RGB','layout':'NCHW','scale':'divide by 255','architecture':'efficientnet_b0','temperature':temperature}
 (out/'preprocessing.json').write_text(json.dumps(prep,indent=2))
 print(f"Exported model/best.onnx; held-out accuracy={test_acc:.4f}, macro-F1={test_f1:.4f}, ECE={ece:.4f}, temp={temperature:.3f}")
if __name__=='__main__':main()
