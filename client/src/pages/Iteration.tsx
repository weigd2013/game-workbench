export default function IterationPage() {
  const iterations = [
    {
      version: 'v1.0',
      date: '2026-03-22',
      author: '父子团队',
      changes: '初始版本：搭建项目骨架，创建四模块基本UI',
      reason: '确定项目方向和整体架构',
      achievements: ['项目看板功能', '游戏策划模板', '积木编程界面', '迭代记录时间线']
    },
    {
      version: 'v0.9',
      date: '2026-03-20',
      author: '爸爸',
      changes: '设计数据库表结构，实现SQLite数据持久化',
      reason: '需要可靠的数据存储，避免LocalStorage限制',
      achievements: ['SQLite集成', 'IndexedDB存储', '数据导入导出']
    },
    {
      version: 'v0.8',
      date: '2026-03-18',
      author: '儿子',
      changes: '设计游戏角色和关卡，绘制初步素材',
      reason: '儿子想加入自己的创意，设计喜欢的太空主题',
      achievements: ['角色设定', '关卡设计', 'UI配色方案']
    },
    {
      version: 'v0.7',
      date: '2026-03-15',
      author: '爸爸',
      changes: '集成Blockly积木编程，添加基础积木块',
      reason: '让儿子用可视化方式学习编程逻辑',
      achievements: ['Blockly集成', '自定义积木', '代码生成']
    },
    {
      version: 'v0.6',
      date: '2026-03-12',
      author: '父子团队',
      changes: '设计知识点融入方案，各模块添加教育提示',
      reason: '确保项目有教育价值，不只是游戏开发',
      achievements: ['知识点标记', '能力锻炼提示', '学习目标']
    },
    {
      version: 'v0.5',
      date: '2026-03-10',
      author: '儿子',
      changes: '测试游戏玩法，提出改进建议',
      reason: '儿子作为目标用户，提供第一手反馈',
      achievements: ['玩法测试', '难度调整', 'bug报告']
    }
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">迭代记录</h2>
        <p className="text-gray-600 mt-2">时间线记录每次改进，培养反思能力和持续改进习惯</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900">版本时间线</h3>
                <p className="text-gray-500 mt-1">记录每一次改进，看到项目的成长历程</p>
              </div>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  新建迭代
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  导出记录
                </button>
              </div>
            </div>

            <div className="relative">
              {/* 时间轴线 */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200" />

              <div className="space-y-8">
                {iterations.map((iteration, index) => (
                  <div key={iteration.version} className="relative">
                    {/* 时间点 */}
                    <div className={`absolute left-6 w-4 h-4 rounded-full border-4 border-white ${
                      index === 0 ? 'bg-green-500' : 'bg-blue-500'
                    }`} />

                    <div className="ml-16">
                      <div className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center mb-2">
                              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mr-3">
                                {iteration.version}
                              </span>
                              <span className="text-gray-500">{iteration.date}</span>
                              <span className="mx-2">·</span>
                              <span className="font-medium text-gray-900">作者：{iteration.author}</span>
                            </div>
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">改了什么</h4>
                            <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{iteration.changes}</p>
                          </div>
                          {index === 0 && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800 font-medium">
                              最新版本
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <h5 className="font-medium text-gray-900 mb-2">为什么改</h5>
                            <p className="text-gray-600">{iteration.reason}</p>
                          </div>
                          <div>
                            <h5 className="font-medium text-gray-900 mb-2">成果</h5>
                            <ul className="space-y-1">
                              {iteration.achievements.map((achievement, i) => (
                                <li key={i} className="flex items-center text-gray-600">
                                  <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                          <div className="flex items-center space-x-4">
                            <button className="text-sm text-blue-600 hover:text-blue-800">查看详情</button>
                            <button className="text-sm text-gray-500 hover:text-gray-700">添加评论</button>
                          </div>
                          <div className="text-sm text-gray-500">
                            {index === 0 ? '刚刚发布' : `${iterations.length - index - 1} 次迭代前`}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 text-center">
              <button className="px-6 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition text-gray-500">
                加载更多历史记录
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">迭代统计</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div>
                  <div className="text-2xl font-bold text-blue-700">{iterations.length}</div>
                  <div className="text-sm text-gray-600">总迭代次数</div>
                </div>
                <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="text-xl font-bold text-green-700">4</div>
                  <div className="text-sm text-gray-600">父子共同</div>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <div className="text-xl font-bold text-yellow-700">2</div>
                  <div className="text-sm text-gray-600">爸爸单独</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">迭代原则</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-blue-800 font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">小步快跑</h4>
                  <p className="text-sm text-gray-600">每次只做一个小的改进，快速验证</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-green-800 font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">及时记录</h4>
                  <p className="text-sm text-gray-600">做了什么、为什么做、效果如何</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-yellow-800 font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">共同参与</h4>
                  <p className="text-sm text-gray-600">父子都要有贡献，培养主人翁意识</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-purple-800 font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">反思优化</h4>
                  <p className="text-sm text-gray-600">定期回顾，总结经验教训</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">下次迭代建议</h3>
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center mb-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-2" />
                  <span className="font-medium text-gray-900">高优先级</span>
                </div>
                <p className="text-sm text-gray-600">添加游戏音效和背景音乐</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center mb-1">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2" />
                  <span className="font-medium text-gray-900">中优先级</span>
                </div>
                <p className="text-sm text-gray-600">实现多语言支持（中英文切换）</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center mb-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                  <span className="font-medium text-gray-900">低优先级</span>
                </div>
                <p className="text-sm text-gray-600">添加更多游戏模板</p>
              </div>
            </div>
            <button className="w-full mt-4 p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition text-gray-500">
              + 添加新建议
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}