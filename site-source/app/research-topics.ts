// Controlled tag vocabulary. Classification uses editorial tags, never prose claims.
export const topicGroups = [
 {label:"全部主题",terms:[]},
 {label:"统一基础模型",terms:["基础模型","统一","多模态","缺失模态"]},
 {label:"脑到图像 / 文本 / 视频",terms:["脑到图像","脑到文本","脑到视频","脑到语言","视觉解码","图像重建","视频重建","图像检索","视频检索","brain-to-image","brain-to-text","brain-to-video","eeg-to-text","fmri-to-text"]},
 {label:"跨被试泛化",terms:["跨被试","跨个体","跨数据集","跨 session","跨session","跨扫描"]},
 {label:"可控生成",terms:["可控生成","扩散编辑","条件生成","条件扩散","视觉编辑"]},
 {label:"模型驱动发现",terms:["机制发现","神经表征","模型驱动","表征审计","机制解释","闭环实验"]},
];
export function matchesTopic(tags:string[], label:string) {
 const group=topicGroups.find(g=>g.label===label);
 return !group || group.terms.length===0 || tags.some(tag=>group.terms.some(term=>tag.toLowerCase().includes(term.toLowerCase())));
}
export const modalities=["fMRI","EEG","MEG","ECoG"];
export function matchesModality(tags:string[],m:string) {return !m || tags.some(t=>t.split(/[^a-zA-Z]+/).some(x=>x.toLowerCase()===m.toLowerCase()));}
