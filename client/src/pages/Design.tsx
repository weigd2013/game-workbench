export default function DesignPage() {
  const sections = [
    {
      title: '游戏概述',
      description: '核心玩法、目标用户、游戏特色',
      content: '一款太空冒险游戏，玩家控制飞船在宇宙中探索，收集资源，与外星生物互动。适合8-12岁儿童，培养空间想象力和逻辑思维。',
      knowledge: '语文：故事创作；数学：资源计算'
    },
    {
      title: '世界观',
      description: '背景故事、游戏场景、时间线',
      content: '故事发生在公元3024年，人类已经建立了星际联盟。玩家作为一名年轻的太空探险家，驾驶着爷爷留下的旧飞船，开始了自己的冒险之旅。',
      knowledge: '语文：叙事结构；科学：太空知识'
    },
    {
      title: '角色设定',
      description: '主角、NPC、敌人、伙伴',
      content: '主角：小明（12岁），勇敢好奇的太空探险家。\nNPC：爷爷（退休宇航员），给予任务和指导。\n敌人：太空海盗、陨石群。\n伙伴：智能机器人小Q。',
      knowledge: '语文：人物描写；美术：角色设计'
    },
    {
      title: '游戏规则',
      description: '胜利条件、失败条件、核心机制',
      content: '胜利：收集10种稀有矿石，抵达目标星球。\n失败：飞船能源耗尽或被海盗捕获。\n核心机制：资源管理、实时躲避、解谜。',
      knowledge: '数学：概率计算；逻辑思维：规则设计'
    },
    {
      title: '关卡设计',
      description: '关卡布局、难度曲线、特殊事件',
      content: '共5个关卡：1.新手训练（地球轨道）→ 2.小行星带 → 3.外星遗迹 → 4.海盗基地 → 5.目标星球。难度逐级增加，每关都有隐藏奖励。',
      knowledge: '数学：坐标计算；物理：运动轨迹'
    }
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">游戏策划</h2>
        <p className="text-gray-600 mt-2">结构化模板设计游戏，融入语数英理化知识点，锻炼综合能力</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">太空冒险游戏</h3>
                <p className="text-gray-500 mt-1">父子合作项目 · 版本 1.0 · 最后更新：今天</p>
              </div>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  保存修改
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  导出文档
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {sections.map((section, index) => (
                <div key={section.title} className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-800 rounded-full font-bold mr-3">
                          {index + 1}
                        </span>
                        <h4 className="text-lg font-semibold text-gray-900">{section.title}</h4>
                      </div>
                      <p className="text-sm text-gray-500 mb-3">{section.description}</p>
                      <div className="bg-gray-50 p-4 rounded-lg whitespace-pre-line text-gray-700">
                        {section.content}
                      </div>
                      <div className="mt-3 flex items-center">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                          📚 知识点
                        </span>
                        <span className="ml-2 text-sm text-gray-600">{section.knowledge}</span>
                      </div>
                    </div>
                    <button className="ml-4 text-gray-400 hover:text-gray-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition text-gray-500">
              + 添加新章节
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">策划助手</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">💡 创意提示</h4>
                <p className="text-sm text-blue-700">考虑加入天气系统：太阳耀斑会影响飞船导航，需要数学计算修正轨道。</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">📝 写作指导</h4>
                <p className="text-sm text-green-700">角色对话要符合年龄特点，使用简单的句子和生动的比喻。</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-medium text-yellow-900 mb-2">🧮 数学融入</h4>
                <p className="text-sm text-yellow-700">设计资源兑换系统：3个铁矿石 = 1个能源，练习乘法除法。</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">知识点统计</h3>
            <div className="space-y-3">
              {['语文', '数学', '英语', '科学', '美术'].map((subject) => (
                <div key={subject} className="flex items-center justify-between">
                  <span className="text-gray-700">{subject}</span>
                  <div className="flex items-center">
                    <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${Math.random() * 60 + 40}%` }}
                      />
                    </div>
                    <span className="ml-3 text-sm font-medium text-gray-900">
                      {Math.floor(Math.random() * 5 + 3)}处
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">能力锻炼</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                <span className="text-gray-700">故事创作能力</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                <span className="text-gray-700">逻辑推理能力</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-3" />
                <span className="text-gray-700">系统思考能力</span>
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3" />
                <span className="text-gray-700">团队协作能力</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}