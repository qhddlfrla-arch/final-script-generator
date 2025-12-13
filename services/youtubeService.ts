export const extractYoutubeId = (url: string): string | null => {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }
  
  return null;
};

export const fetchYoutubeTranscript = async (videoId: string): Promise<string> => {
  try {
    // YouTube Transcript API를 사용하여 자막 가져오기
    const response = await fetch(`https://youtube-transcript-api.p.rapidapi.com/transcript?videoId=${videoId}`, {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': import.meta.env.VITE_RAPIDAPI_KEY || '',
        'X-RapidAPI-Host': 'youtube-transcript-api.p.rapidapi.com'
      }
    });
    
    if (!response.ok) {
      throw new Error('자막을 가져올 수 없습니다.');
    }
    
    const data = await response.json();
    
    if (!data || !Array.isArray(data)) {
      throw new Error('자막 데이터가 올바르지 않습니다.');
    }
    
    // 자막 텍스트 결합
    const transcript = data.map((item: any) => item.text).join(' ');
    return transcript;
  } catch (error) {
    console.error('YouTube transcript fetch error:', error);
    throw new Error('유튜브 자막을 가져오는데 실패했습니다. URL을 확인하거나 수동으로 대본을 입력해주세요.');
  }
};
