import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IMenu } from '../menuModel';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private baseUrl = "http://103.109.78.175:8050/api/MenuMasters/GetMenuMasterList/173/98/145"

  constructor(private http : HttpClient) { }

  getMenusList (): Observable<IMenu[]> {
    return this.http.get<IMenu[]>(this.baseUrl)
  }
}
