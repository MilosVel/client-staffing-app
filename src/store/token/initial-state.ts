type TokenStoreData = {
  accessToken: string;
  refreshToken: string;
  role: string;
};

export type SetTokenData = Omit<TokenStoreData, 'role'>;
type TokenStoreActions = {
  actions: {
    setToken: (data: SetTokenData) => void;
    clearTokenStore: VoidFunction;
  };
};

export type TokenStore = TokenStoreData & TokenStoreActions;

export const TOKEN_STORE_INITIAL_STATE: TokenStoreData = {
  accessToken: '',
  refreshToken: '',
  role: '',
};
