interface MenuItem {
  path?: string;
  subMenu?: MenuItem[];
}

export const isParentActive = (children: MenuItem[] | undefined, path: string | undefined): boolean => {
  if (!children || !path) return false;
  
  const currentBasePath = path.split('/')[1];
  
  return children.some((item) => 
    item.path?.split('/')[1] === currentBasePath ||
    item.subMenu?.some((subItem) => subItem.path?.split('/')[1] === currentBasePath)
  );
};