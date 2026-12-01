export type TActiveLinkProps = {
  url: string;
  children?: React.ReactNode;
};

export type TMenuItem = {
  url: string;
  title: string;
  icon?: React.ReactNode;
};

export type TCreateUser = {
  clerkId: string;
  username: string;
  email_address: string;
  name?: string;
  avatar?: string;
};
