export interface websiteEvent {
  stream_name?: string;
  url: string;
  website_id: string;
}
export interface websiteSaveEvent {
  stream_name: string;
  response_time_ms: string;
  status: string;
  status_code: string;
  region_name: string;
  website_id: string;
  email?: string;
}

export interface RedisStreamMessage {
  id: string;
  message: Record<string, string>;
}

export interface RedisStreamResponse {
  name: string;
  messages: RedisStreamMessage[];
}
