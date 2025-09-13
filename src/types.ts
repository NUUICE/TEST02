export type Todo = {
  id: string;
  text: string;
  createdAt: number;
};

export type Course = {
  id: string;
  code: string;
  nameTH: string;
  nameEN: string;
  credits: number;
  instructor: string;
  grade?: string;
};
