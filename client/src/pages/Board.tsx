export default function BoardPage() {
  const columns = [
    { title: '策划', color: 'bg-blue-100', tasks: ['设计游戏剧情', '确定游戏规则', '编写角色设定'] },
    { title: '设计', color: 'bg-green-100', tasks: ['绘制游戏地图', '设计UI界面', '创建角色素材'] },
    { title: '开发', color: 'bg-yellow-100', tasks: ['实现角色移动', '添加碰撞检测', '编写计分系统'] },
    { title: '测试', color: 'bg-purple-100', tasks: ['测试游戏平衡', '修复已知bug', '优化性能'] }
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">项目看板</h2>
        <p className="text-gray-600 mt-2">四列看板管理开发流程，拖拽任务卡片，跟踪项目进度</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((column) => (
          <div key={column.title} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{column.title}</h3>
              <span className={`${column.color} text-gray-800 px-3 py-1 rounded-full text-sm font-medium`}>
                {column.tasks.length} 个任务
              </span>
            </div>

            <div className="space-y-4">
              {column.tasks.map((task, index) => (
                <div
                  key={index}
                  className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg border border-gray-200 cursor-move transition"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-medium text-gray-900">{task}</h4>
                      <p className="text-sm text-gray-500 mt-1">负责人：{index % 2 === 0 ? '爸爸' : '儿子'}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded ${
                      index % 3 === 0 ? 'bg-red-100 text-red-800' :
                      index % 3 === 1 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {index % 3 === 0 ? '高' : index % 3 === 1 ? '中' : '低'}
                    </span>
                  </div>
                  <div className="mt-3 text-xs text-gray-400">拖拽到其他列改变状态</div>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition text-gray-500">
              + 添加新任务
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">项目统计</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-700">12</div>
            <div className="text-sm text-gray-600">总任务数</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-700">8</div>
            <div className="text-sm text-gray-600">已完成</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-700">3</div>
            <div className="text-sm text-gray-600">进行中</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-700">1</div>
            <div className="text-sm text-gray-600">待开始</div>
          </div>
        </div>
      </div>
    </div>
  )
}