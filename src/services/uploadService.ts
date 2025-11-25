// Mock upload service for activity attachments
export interface UploadResult {
    id: string;
    url: string;
    name: string;
    mime: string;
    size: number;
  }
  
  export async function uploadFile(file: File): Promise<UploadResult> {
    // Simulate upload delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Mock upload - in production this would upload to storage
    const mockUrl = URL.createObjectURL(file);
    
    return {
      id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      url: mockUrl,
      name: file.name,
      mime: file.type,
      size: file.size,
    };
  }
  
  export async function deleteFile(id: string): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    // Mock delete
    return true;
  }
  