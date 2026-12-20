export const modules=['Projects','Clients','Finance','Hiring','Sales'];
export const clients=[{id:'sunrise',name:'Sunrise Foods',contact:'Meera Joshi',call:'10:10 AM',message:'The new cut looks good. Please update the end card and confirm the final delivery date before our call.',sent:'Today, 9:42 AM'},{id:'kestrel',name:'Kestrel Motors',contact:'Dev Patel',call:'2:00 PM',message:'Can you share the revised campaign estimate before we approve the next phase?',sent:'Yesterday, 4:15 PM'},{id:'bloom',name:'Bloom Skincare',contact:'Anika Rao',call:'Tomorrow, 11:00 AM',message:'We will send the product imagery tomorrow morning.',sent:'Yesterday, 5:20 PM'}];
export const items=[
{id:'P1',module:'Projects',client:'sunrise',title:'Final campaign end card',detail:'Revise end card and export final cut',owner:'Pranav · Editor',waiting:'us',due:'Today, 11 AM',urgent:true},
{id:'P2',module:'Projects',client:'sunrise',title:'Storyboard approval',detail:'Approval needed before animation begins',owner:'Riya · Producer',waiting:'client',due:'Today, 12 PM',urgent:true},
{id:'C1',module:'Clients',client:'sunrise',title:'Account review call',detail:'Confirm scope, approvals and delivery timeline',owner:'Arjun · Account manager',waiting:'us',due:'Today, 10:10 AM',urgent:true},
{id:'F1',module:'Finance',client:'sunrise',title:'Invoice SC-104 · ₹85,000',detail:'Payment reminder; 5 days overdue',owner:'Nisha · Finance',waiting:'client',due:'Overdue',urgent:true},
{id:'H1',module:'Hiring',client:'sunrise',title:'Freelance motion designer',detail:'Shortlist two candidates for campaign resourcing',owner:'Riya · Producer',waiting:'us',due:'Today, 3 PM',urgent:true},
{id:'S1',module:'Sales',client:'sunrise',title:'Q2 retainer proposal · ₹2.4L',detail:'Client reviewing revised scope',owner:'Arjun · Account manager',waiting:'client',due:'Tomorrow',urgent:false},
{id:'P3',module:'Projects',client:'kestrel',title:'EV launch rough cut',detail:'Internal review before client handoff',owner:'Pranav · Editor',waiting:'us',due:'Today, 4 PM',urgent:true},
{id:'C2',module:'Clients',client:'kestrel',title:'Campaign estimate approval',detail:'Awaiting written approval',owner:'Arjun · Account manager',waiting:'client',due:'Today, 2 PM',urgent:true},
{id:'F2',module:'Finance',client:'kestrel',title:'Deposit received · ₹60,000',detail:'Payment reconciled',owner:'Nisha · Finance',waiting:'done',due:'Yesterday',urgent:false},
{id:'S2',module:'Sales',client:'kestrel',title:'Phase two estimate',detail:'Prepare updated quotation',owner:'Arjun · Account manager',waiting:'us',due:'Today, 1 PM',urgent:true},
{id:'P4',module:'Projects',client:'bloom',title:'Product image assets',detail:'Awaiting high-resolution images',owner:'Neha · Designer',waiting:'client',due:'Tomorrow',urgent:false},
{id:'C3',module:'Clients',client:'bloom',title:'Monthly review agenda',detail:'Draft discussion topics',owner:'Arjun · Account manager',waiting:'us',due:'Tomorrow',urgent:false},
{id:'F3',module:'Finance',client:'bloom',title:'March invoice · ₹42,000',detail:'Prepare draft invoice',owner:'Nisha · Finance',waiting:'us',due:'Tomorrow',urgent:false},
{id:'H2',module:'Hiring',client:'bloom',title:'Copywriter interview',detail:'Interview for upcoming launch',owner:'Riya · Producer',waiting:'us',due:'Today, 5 PM',urgent:true},
{id:'S3',module:'Sales',client:'bloom',title:'Launch expansion',detail:'Scope agreed',owner:'Arjun · Account manager',waiting:'done',due:'Yesterday',urgent:false}];
export const allowed=role=>role==='editor'?['Projects','Clients']:modules;
export const visible=(role,records=items)=>records.filter(x=>allowed(role).includes(x.module));
export const attention=(role,records=items)=>visible(role,records).filter(x=>x.urgent&&x.waiting!=='done');
