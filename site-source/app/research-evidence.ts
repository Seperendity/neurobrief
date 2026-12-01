/** Editorial evidence records. Checked 2026-11-12; verification scope is explicit per entry.
 * Unknown means not verified in this audit, not an absent experiment. No aggregate scores.
 */
export type ResearchEvidence = {
  verificationScope: "methods" | "abstract";
  checkedAt: string;
  targetData: string;
  adaptation: string;
  generalization: string;
  inference: string;
  evidenceUrl: string;
  evidenceLocation: string;
};

export const researchEvidence: Record<string, ResearchEvidence> = {
  'cvpr-2026-braincodec': {
    verificationScope: "methods",
    checkedAt: "2026-11-12",
    targetData: '需要目标被试的图像–fMRI 配对上下文；Table 1 使用 200 张上下文图像。',
    adaptation: '上下文学习；不对新被试进行梯度微调。',
    generalization: '留出 NSD 被试；另报告 NSD → BOLD5000 的跨扫描仪迁移。不要求共享刺激或解剖对齐。',
    inference: '待解码 fMRI＋预先提供的配对上下文；预测图像嵌入并做候选检索，不是零目标数据。',
    evidenceUrl: 'https://arxiv.org/html/2604.08537v1',
    evidenceLocation: '原文 §3.1–3.3、Figure 1、Table 1；已查阅方法与表格。'
  },
  'cvpr-2026-duala': {
    verificationScope: "abstract",
    checkedAt: "2026-11-12",
    targetData: '需要目标被试配对数据；官方摘要报告约 1 小时 fMRI 的微调设置。',
    adaptation: '针对目标被试微调；具体可训练模块未核实。',
    generalization: 'NSD 内跨被试适配；跨数据集和未知刺激划分未核实。',
    inference: 'fMRI 视觉检索与重建；完整推理附加输入未核实。',
    evidenceUrl: 'https://openaccess.thecvf.com/content/CVPR2026/html/Li_Duala_Dual-Level_Alignment_of_Subjects_and_Stimuli_for_Cross-Subject_fMRI_CVPR_2026_paper.html',
    evidenceLocation: 'CVF 官方摘要；摘要级核验，全文实验细节待核验。'
  },
  'iclr-2026-iclr2026-brain-it': {
    verificationScope: "methods",
    checkedAt: "2026-11-12",
    targetData: '目标被试配对记录；报告 1 小时，并提供 30/15 分钟设置。',
    adaptation: '先适配 Brain Encoder 建立体素簇映射，再冻结主干、优化新被试的体素嵌入；含合成响应增强。',
    generalization: 'NSD 新被试少样本迁移；共享图像作为测试集。另有 NSD-Synthetic 定性分布外评估。',
    inference: 'fMRI 与预先建立的体素簇映射；预测语义和结构特征，再生成图像。',
    evidenceUrl: 'https://arxiv.org/html/2510.25976v2',
    evidenceLocation: '原文 §3、§5.1、§5.3、Appendix D.4；已查阅方法和迁移协议。'
  },
  'iclr-2026-iclr2026-nrf': {
    verificationScope: "abstract",
    checkedAt: "2026-11-12",
    targetData: '新被试数据用于微调；具体样本量未核实。',
    adaptation: '跨被试预训练后微调；以 MNI 坐标提供解剖参照。',
    generalization: '报告被试内编码与跨被试适配；不能据此标记为零样本解码。',
    inference: '图像＋MNI 空间坐标 → fMRI 响应；这是编码任务。',
    evidenceUrl: 'https://arxiv.org/abs/2510.07342v2',
    evidenceLocation: '作者预印本 v2 摘要；摘要级核验，样本量与实验表格待核验。'
  },
  'iclr-2026-iclr2026-vcflow': {
    verificationScope: "abstract",
    checkedAt: "2026-11-12",
    targetData: '官方摘要称不做被试特异训练；是否使用目标统计或其他校准信息未核实。',
    adaptation: '作者报告未见被试无需重新训练；完整测试时处理待核验。',
    generalization: '报告未见被试的视频重建；刺激重叠、跨数据集协议未核实。',
    inference: 'fMRI → 连续视觉重建；完整推理输入与预处理依赖未核实。',
    evidenceUrl: 'https://proceedings.iclr.cc/paper_files/paper/2026/hash/994545b2308bbbbc97e3e687ea9e464f-Abstract-Conference.html',
    evidenceLocation: 'ICLR 官方摘要；摘要级核验，不据此宣称完全零目标信息。'
  },
  'cvpr-2026-neuroflow': {
    verificationScope: "abstract",
    checkedAt: "2026-11-12",
    targetData: '未核实；官方摘要未明确跨被试适配所需数据。',
    adaptation: '未核实；统一编解码本身不能推出无需个体适配。',
    generalization: '官方摘要支持统一视觉编解码；跨被试、跨数据集与刺激留出细节未核实。',
    inference: '双向任务：视觉潜变量 → 神经潜变量，或神经潜变量 → 视觉潜变量；通过 XFM 连接。',
    evidenceUrl: 'https://openaccess.thecvf.com/content/CVPR2026/html/Mai_NeuroFlow_Toward_Unified_Visual_Encoding_and_Decoding_from_Neural_Activity_CVPR_2026_paper.html',
    evidenceLocation: 'CVF 官方摘要；摘要级核验，不能作为跨被试能力已验证的依据。'
  },
"iclr-2026-iclr2026-mindhier": {
  "verificationScope": "abstract",
  "checkedAt": "2026-11-13",
  "targetData": "目标被试配对数据需求与数量未核实。",
  "adaptation": "层级 fMRI 编码及 CLIP 对齐；新被试适配方式未核实。",
  "generalization": "官方摘要报告 NSD 重建；不能据此判断未知被试或跨数据集泛化。",
  "inference": "fMRI 层级嵌入引导尺度自回归生成；附加推理输入未核实。",
  "evidenceUrl": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/6fe6a2ba2594521d15af3b1f2162d79c-Abstract-Conference.html",
  "evidenceLocation": "ICLR 官方摘要；未查阅划分与迁移协议。"
},
"iclr-2026-iclr2026-prism": {
  "verificationScope": "methods",
  "checkedAt": "2026-11-13",
  "targetData": "训练使用 fMRI–图像配对及由图像生成的结构化描述；新被试数据需求未核实。",
  "adaptation": "训练脑编码器、微调语言模型；物体中心扩散及属性关系搜索。",
  "generalization": "§4.1 在 NSD、BOLD5000、GOD 分别评价；多数据集实验不等于跨数据集零样本迁移。",
  "inference": "Figure 1：推理由 fMRI 预测结构化描述再生成图像；图像描述监督在训练阶段构造。",
  "evidenceUrl": "https://proceedings.iclr.cc/paper_files/paper/2026/file/8dea30350a2d80e41125720356299a0d-Paper-Conference.pdf",
  "evidenceLocation": "Figure 1、§3、§4.1、Table 2；已查阅方法与实验。"
},
"iclr-2026-iclr2026-brain-semantoks": {
  "verificationScope": "methods",
  "checkedAt": "2026-11-13",
  "targetData": "下游线性探针需要带标签训练数据；不能把冻结编码器称为完全零样本。",
  "adaptation": "线性探针冻结 teacher 编码器；另报告全模型微调对照。",
  "generalization": "§4–5：分布内及分布外下游任务、任务态区块分类；不是脑到图像生成验证。",
  "inference": "ROI 时间序列；测试时平均 8 个等距时间裁剪的预测。",
  "evidenceUrl": "https://proceedings.iclr.cc/paper_files/paper/2026/file/162aa614b2684b3724375241195f55b4-Paper-Conference.pdf",
  "evidenceLocation": "§4–5、Appendix A.6；已查阅线性探针和测试协议。"
},
"iclr-2026-iclr2026-soc-fmri": {
  "verificationScope": "abstract",
  "checkedAt": "2026-11-13",
  "targetData": "下游标签数量、目标被试数据需求未核实。",
  "adaptation": "以随机最优控制学习连续时间潜动力学；下游微调协议未核实。",
  "generalization": "官方摘要报告多种下游任务；跨被试与跨数据集具体划分未核实。",
  "inference": "fMRI 时间序列表征；作者报告免模拟推理，附加输入未核实。",
  "evidenceUrl": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/a742348e01f3ba9a36307d13848359a8-Abstract-Conference.html",
  "evidenceLocation": "ICLR 官方摘要；未查阅具体实验协议。"
},
"iclr-2026-iclr2026-only-brains-align": {
  "verificationScope": "abstract",
  "checkedAt": "2026-11-13",
  "targetData": "分析使用真实被试 fMRI；不是新被试零样本解码方法。",
  "adaptation": "比较模型与脑区的表征关系；预测映射拟合细节未核实。",
  "generalization": "BOLD Moments 视频 fMRI 的跨 ROI 关系；摘要报告跨被试模式稳定。",
  "inference": "视觉模型表征与脑区响应用于 APA 对齐分析；不生成刺激。",
  "evidenceUrl": "https://arxiv.org/abs/2604.21780v1",
  "evidenceLocation": "作者预印本 v1 摘要；未查阅拟合和数据划分细节。"
},
"icml-2026-omni-fmri": {
  "verificationScope": "abstract",
  "checkedAt": "2026-11-13",
  "targetData": "摘要报告 49,497 次 fMRI session 预训练；目标任务样本量未核实。",
  "adaptation": "体素级、无图谱预训练与动态分块；下游适配方式未核实。",
  "generalization": "预训练覆盖 9 个数据集，基准覆盖 11 个数据集；其重叠与留出协议未核实。",
  "inference": "体素级 fMRI；下游静息态与任务态任务，具体输入长度未核实。",
  "evidenceUrl": "https://arxiv.org/abs/2601.23090v1",
  "evidenceLocation": "作者预印本 v1 摘要；不能把多数据集基准直接视为未知域测试。"
},
"cvpr-2026-cinebrain": {
  "verificationScope": "abstract",
  "checkedAt": "2026-11-13",
  "targetData": "数据包含 6 小时同步 EEG–fMRI 视听记录；目标被试训练量未核实。",
  "adaptation": "CineSync 融合脑信号；项目页说明使用 LoRA 调整视频解码器。",
  "generalization": "视频重建及单模态对照；未核实未知被试、剧集互斥和跨数据集协议。",
  "inference": "同步 fMRI 与 EEG 经融合编码器生成视频；项目图注说明灰框仅训练使用。",
  "evidenceUrl": "https://jianxgao.github.io/CineBrain/",
  "evidenceLocation": "作者项目页 Abstract、Framework；摘要及框架级核验，未查阅实验表格。"
},
"cvpr-2026-fmri-lm": {
  "verificationScope": "abstract",
  "checkedAt": "2026-11-13",
  "targetData": "下游目标数据量未核实；摘要分别报告零样本和少样本结果。",
  "adaptation": "离散脑 token、脑–文联合建模、指令微调；另报告 LoRA 适配。",
  "generalization": "零样本定义、测试任务与预训练重叠未核实；不据摘要认定未知被试零样本。",
  "inference": "fMRI token 与语言联合建模；任务所需提示及其他输入未核实。",
  "evidenceUrl": "https://arxiv.org/abs/2511.21760v4",
  "evidenceLocation": "作者预印本 v4 摘要；未查阅任务级评估协议。"
},
"cvpr-2026-roitok": {
  "verificationScope": "abstract",
  "checkedAt": "2026-11-13",
  "targetData": "目标被试样本量未核实。",
  "adaptation": "ROI 引导预训练、Sparse ROI Context Fusion 与递进嵌入压缩；具体适配参数未核实。",
  "generalization": "机构官方摘要报告 NSD、GOD 迁移及加性噪声鲁棒性；迁移划分未核实。",
  "inference": "ROI 组织的 fMRI 用于视觉解码；具体输出和推理附加条件未核实。",
  "evidenceUrl": "https://researchportal.hkust.edu.hk/en/publications/modeling-the-brains-grammar-roi-guided-fmri-pretraining-for-trans/",
  "evidenceLocation": "作者机构官方论文记录及摘要；未查阅全文实验。"
}
};
