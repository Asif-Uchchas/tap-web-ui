import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

interface ApiMenuItem {
  id: number;
  parent_id: number | null;
  page_name: string;
  icon: string | null;
  route: string;
  visible: number;
  menu_order: number;
  created_at: string;
  updated_at: string;
}

interface ApiResponse {
  data: ApiMenuItem[];
  count: number;
  totalCount: number;
  page: number;
  pagesize: number;
  success: boolean;
  message: string;
}

interface MenuItem {
  name: string;
  icon: string;
  href?: string;
  submenu?: SubMenuItem[];
}

interface SubMenuItem {
  name: string;
  icon: string;
  href: string;
}

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  constructor(private http: HttpClient) {}

  getMenuItems(): Observable<MenuItem[]> {
    return this.http.get<ApiResponse>('/api/pages').pipe(
      map((response: ApiResponse) => {
        const items = response.data
          .filter((item: ApiMenuItem) => item.visible === 1)
          .sort((a: ApiMenuItem, b: ApiMenuItem) => a.menu_order - b.menu_order);
        const mainItems: MenuItem[] = [];
        const subItemsMap: { [key: number]: SubMenuItem[] } = {};

        items.forEach((item: ApiMenuItem) => {
          if (item.parent_id === null) {
            mainItems.push({
              name: item.page_name, // Assuming page_name is the translation key or display name
              icon: item.icon || '', // Use provided icon or default to empty string
              href: item.route,
              submenu: [],
            });
          } else {
            if (!subItemsMap[item.parent_id]) {
              subItemsMap[item.parent_id] = [];
            }
            subItemsMap[item.parent_id].push({
              name: item.page_name,
              icon: item.icon || '',
              href: item.route,
            });
          }
        });

        console.log('[MenuService] Main items before submenu assignment:', mainItems);
        console.log('[MenuService] Sub items map:', subItemsMap);

        // Assign and sort submenus
        mainItems.forEach((main: MenuItem) => {
          const parent = items.find(
            (i: ApiMenuItem) => i.page_name === main.name && i.parent_id === null,
          );
          if (parent && subItemsMap[parent.id]) {
            main.submenu = subItemsMap[parent.id].sort((a: SubMenuItem, b: SubMenuItem) => {
              const aItem = items.find(
                (i: ApiMenuItem) => i.page_name === a.name && i.parent_id === parent.id,
              );
              const bItem = items.find(
                (i: ApiMenuItem) => i.page_name === b.name && i.parent_id === parent.id,
              );
              return (aItem?.menu_order || 0) - (bItem?.menu_order || 0);
            });
          }
        });

        console.log('[MenuService] Final menu items:', mainItems);

        return mainItems;
      }),
    );
  }
}
