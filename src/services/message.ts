// 预留接口 - 留言系统
// 当前版本不实现，仅作为接口预留

export interface Message {
  id: string
  studentId: string
  studentName: string
  content: string
  createdAt: string
  likes: number
  replies: Reply[]
}

export interface Reply {
  id: string
  authorId: string
  authorName: string
  content: string
  createdAt: string
}

export interface MessageService {
  // 留言操作
  getMessages(options?: MessageQueryOptions): Promise<Message[]>
  getMessageById(id: string): Promise<Message | null>
  createMessage(studentId: string, content: string): Promise<Message>
  deleteMessage(id: string): Promise<boolean>

  // 点赞
  likeMessage(messageId: string): Promise<boolean>
  unlikeMessage(messageId: string): Promise<boolean>

  // 回复
  addReply(messageId: string, authorId: string, content: string): Promise<Reply>
  deleteReply(messageId: string, replyId: string): Promise<boolean>
}

export interface MessageQueryOptions {
  studentId?: string
  year?: string
  limit?: number
  offset?: number
  orderBy?: 'createdAt' | 'likes'
  order?: 'asc' | 'desc'
}

// 预留实现示例
export const messageService: MessageService = {
  async getMessages(options?: MessageQueryOptions): Promise<Message[]> {
    // TODO: 获取留言列表
    console.log('Message service not implemented', options)
    return []
  },

  async getMessageById(id): Promise<Message | null> {
    // TODO: 获取留言详情
    console.log('Message service not implemented', id)
    return null
  },

  async createMessage(studentId, content): Promise<Message> {
    // TODO: 创建留言
    console.log('Message service not implemented', studentId, content)
    throw new Error('Not implemented')
  },

  async deleteMessage(id): Promise<boolean> {
    // TODO: 删除留言
    console.log('Message service not implemented', id)
    return false
  },

  async likeMessage(messageId): Promise<boolean> {
    // TODO: 点赞
    console.log('Message service not implemented', messageId)
    return false
  },

  async unlikeMessage(messageId): Promise<boolean> {
    // TODO: 取消点赞
    console.log('Message service not implemented', messageId)
    return false
  },

  async addReply(messageId, authorId, content): Promise<Reply> {
    // TODO: 添加回复
    console.log('Message service not implemented', messageId, authorId, content)
    throw new Error('Not implemented')
  },

  async deleteReply(messageId, replyId): Promise<boolean> {
    // TODO: 删除回复
    console.log('Message service not implemented', messageId, replyId)
    return false
  }
}