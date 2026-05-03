export interface PoemRequest {
  user_text: string;
}

export interface PoemResponse {
  poem: string;
  lines: string[];
}
