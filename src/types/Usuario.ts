export type AuthLoginInput = {
  email: string;
  senha: string;
};

export type AuthRegisterInput = {
  nome: string;
  email: string;
  senha: string;
};

export type AuthUser = {
  id?: string | number;
  id_usuario?: string | number;
  nome?: string;
  email?: string;
};

export type AuthSession = {
  token: string;
  user?: AuthUser;
};
