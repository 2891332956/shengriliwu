// 预留接口 - 图片上传
// 当前版本不实现，仅作为接口预留

export interface UploadResult {
  success: boolean
  url?: string
  error?: string
}

export interface ImageUploadOptions {
  maxSize?: number // in bytes
  allowedTypes?: string[]
  quality?: number
  generateThumbnail?: boolean
}

export interface UploadService {
  // 图片上传
  uploadImage(file: File, options?: ImageUploadOptions): Promise<UploadResult>
  uploadMultipleImages(files: File[], options?: ImageUploadOptions): Promise<UploadResult[]>
  
  // 图片管理
  deleteImage(url: string): Promise<boolean>
  getImageInfo(url: string): Promise<ImageInfo | null>
  
  // 图片处理
  compressImage(file: File, quality: number): Promise<File>
  resizeImage(file: File, width: number, height: number): Promise<File>
  generateThumbnail(file: File, size: number): Promise<File>
}

export interface ImageInfo {
  url: string
  width: number
  height: number
  size: number
  format: string
  createdAt: string
}

// 预留实现示例
export const uploadService: UploadService = {
  async uploadImage(file: File, options?: ImageUploadOptions): Promise<UploadResult> {
    // TODO: 实现图片上传
    console.log('Upload service not implemented', file, options)
    return { success: false, error: 'Not implemented' }
  },

  async uploadMultipleImages(files: File[], options?: ImageUploadOptions): Promise<UploadResult[]> {
    // TODO: 批量上传
    console.log('Upload service not implemented', files, options)
    return files.map(() => ({ success: false, error: 'Not implemented' }))
  },

  async deleteImage(url: string): Promise<boolean> {
    // TODO: 删除图片
    console.log('Upload service not implemented', url)
    return false
  },

  async getImageInfo(url: string): Promise<ImageInfo | null> {
    // TODO: 获取图片信息
    console.log('Upload service not implemented', url)
    return null
  },

  async compressImage(file: File, quality: number): Promise<File> {
    // TODO: 压缩图片
    console.log('Upload service not implemented', file, quality)
    return file
  },

  async resizeImage(file: File, width: number, height: number): Promise<File> {
    // TODO: 调整图片大小
    console.log('Upload service not implemented', file, width, height)
    return file
  },

  async generateThumbnail(file: File, size: number): Promise<File> {
    // TODO: 生成缩略图
    console.log('Upload service not implemented', file, size)
    return file
  }
}