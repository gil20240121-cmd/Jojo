export interface GuideRequest {
  obstacle: string;
  style: string;
  difficulty: string;
}

export interface GuideResponse {
  content: string;
  imageUrl?: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export const DIFFICULTY_LEVELS = [
  "Sprint (竞速赛)",
  "Super (超级赛)",
  "Beast (野兽赛)"
];

const CORE_OBSTACLES = [
  "Fire Jump (跳火盆)",
  "Barbed Wire Crawl (铁丝网穿越)",
  "Rope Climb (爬绳)",
  "Atlas Carry (雅典娜神盾)",
  "Spear Throw (掷标枪)",
  "Bucket Brigade (搬运提桶)",
  "Monkey Bars (云梯)",
  "Hercules Hoist (赫拉克勒斯之石)",
  "Slip Wall (滑索墙)",
  "Vertical Cargo (垂直网梯)",
  "Inverted Wall (逆向墙)",
  "Sandbag Carry (沙袋搬运)",
  "7ft Wall (7英尺墙)",
  "Over Under Through (翻越穿越)"
];

const SUPER_ADDITIONS = [
  "Stairway to Sparta (斯巴达阶梯)",
  "Olympus (奥林匹斯之巅)",
  "Twister (空中栈道)",
  "Z-Wall (Z型墙)",
  "Bender (弯曲梯)",
  "The Box (魔盒)",
  "Multi-Rig (多重吊环)"
];

const BEAST_ADDITIONS = [
  "Tyrolean Traverse (横渡绳索)",
  "Ape Hanger (人猿泰山)",
  "Helix (螺旋梯)",
  "Beater (打击者)",
  "Armer (阿梅尔)",
  "Rolling Mud (泥浆翻滚)"
];

export const OBSTACLES_BY_DIFFICULTY: Record<string, string[]> = {
  "Sprint (竞速赛)": CORE_OBSTACLES.sort(),
  "Super (超级赛)": [...CORE_OBSTACLES, ...SUPER_ADDITIONS].sort(),
  "Beast (野兽赛)": [...CORE_OBSTACLES, ...SUPER_ADDITIONS, ...BEAST_ADDITIONS].sort()
};

export const STYLE_PRESETS = [
  "展现野性泥泞美 (Wild & Muddy)",
  "展现优雅力量感 (Elegant Power)",
  "展现终点后的释然 (Relief & Joy)",
  "硬核战斗风 (Hardcore Combat)",
  "团队协作高光 (Team Spirit)",
  "展现坚韧耐力 (Endurance Focus)",
  "展现疾速爆发 (Showcase Speed)",
  "展现冷静策略 (Strategy Focus)",
  "电影级质感 (Cinematic Drama)",
  "胜利者的怒吼 (Victory Roar)",
  "灵动敏捷流 (Focused Agility)",
  "原始坚毅感 (Raw Grit)"
];