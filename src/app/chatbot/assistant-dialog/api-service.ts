import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpEvent,
  HttpEventType,
  HttpParams,
  HttpProgressEvent,
  HttpResponse,
} from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

const hostname: string = 'https://endlessly-frank-blowfish.ngrok-free.app/api/aptoide-support';

export class RequestParameters {
  constructor(
    public label: string,
    public data: any,
  ) {}
}
@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private httpClient: HttpClient) {}

  get(
    url: string,
    parameters: RequestParameters[] = [],
    nocache = false,
    doCatchError = false,
    responseType: any = 'json',
  ) {
    url = `${hostname}${url}`;
    let httpParams = new HttpParams();
    for (const parameter of parameters) {
      httpParams = httpParams.append(parameter.label, parameter.data);
    }
    if (nocache) {
      httpParams = httpParams.set('nocache', true.toString());
    }
    if (doCatchError) {
      return this.httpClient.get(url, { params: httpParams, responseType }).pipe(
        catchError((err: any) => {
          return of(null);
        }),
      );
    }
    return this.httpClient.get(url, {
      params: httpParams,
      responseType: responseType,
    });
  }

  getWithEncodedParams(
    url: string,
    parameters: RequestParameters[] = [],
    nocache = false,
    doCatchError = false,
    responseType: any = 'json',
  ) {
    url = `${hostname}${url}`;
    let httpParams = new HttpParams();
    for (const parameter of parameters) {
      httpParams = httpParams.set(parameter.label, parameter.data);
    }
    if (nocache) {
      httpParams = httpParams.set('nocache', true.toString());
    }
    if (doCatchError) {
      return this.httpClient.get(url, { params: httpParams, responseType }).pipe(
        catchError((err: any) => {
          return of(null);
        }),
      );
    }
    return this.httpClient.get(url, {
      params: httpParams,
      responseType: responseType,
    });
  }

  post(
    url: string,
    parameters: RequestParameters[] = [],
    nocache = false,
    responseType: any = 'json',
  ) {
    url = `${hostname}${url}`;
    const formData = new FormData();
    for (const parameter of parameters) {
      if (['boolean', 'number'].includes(typeof parameter.data)) {
        formData.append(parameter.label, parameter.data.toString());
        continue;
      }
      formData.append(parameter.label, parameter.data);
    }
    let httpParams = new HttpParams();
    if (nocache) {
      httpParams = httpParams.set('nocache', true.toString());
    }

    return this.httpClient.post(url, formData, {
      params: httpParams,
      responseType: responseType,
    });
  }

  postUrlEncoded(
    url: string,
    parameters: RequestParameters[] = [],
    nocache = false,
    responseType: any = 'json',
  ) {
    url = `${hostname}${url}`;
    let httpParams = new HttpParams();
    if (nocache) {
      httpParams = httpParams.set('nocache', true.toString());
    }
    let body = new HttpParams();
    for (const parameter of parameters) {
      body = body.set(
        parameter.label,
        ApiService.isNotEmpty(parameter.data) ? parameter.data.toString() : null,
      );
    }
    return this.httpClient.post(url, body, {
      params: httpParams,
      responseType: responseType,
    });
  }

  postWithQuery(
    url: string,
    parameters: RequestParameters[] = [],
    nocache = false,
    responseType: any = 'json',
  ) {
    url = `${hostname}${url}`;
    let httpParams = new HttpParams();
    for (const parameter of parameters) {
      httpParams = httpParams.append(parameter.label, parameter.data);
    }
    if (nocache) {
      httpParams = httpParams.set('nocache', true.toString());
    }

    return this.httpClient.post(url, null, {
      params: httpParams,
      responseType: responseType,
    });
  }

  postWithList(url: string, list: string[] = [], nocache = false, responseType: any = 'json') {
    url = `${hostname}${url}`;
    let httpParams = new HttpParams();
    if (nocache) {
      httpParams = httpParams.set('nocache', true.toString());
    }

    return this.httpClient.post(url, list, {
      params: httpParams,
      responseType: responseType,
    });
  }

  postWithJson(url: string, json: any, nocache = false, responseType: any = 'json') {
    url = `${hostname}${url}`;
    let httpParams = new HttpParams();
    if (nocache) {
      httpParams = httpParams.set('nocache', true.toString());
    }

    return this.httpClient.post(url, json, {
      params: httpParams,
      responseType: responseType,
    });
  }

  postWithProgress(
    url: string,
    parameters: RequestParameters[] = [],
    nocache = false,
    responseType: any = 'json',
  ) {
    url = `${hostname}${url}`;
    const formData = new FormData();
    for (const parameter of parameters) {
      if (['boolean', 'number'].includes(typeof parameter.data)) {
        formData.append(parameter.label, parameter.data.toString());
        continue;
      }
      formData.append(parameter.label, parameter.data);
    }
    let httpParams = new HttpParams();
    if (nocache) {
      httpParams = httpParams.set('nocache', true.toString());
    }
    return this.httpClient.post(url, formData, {
      params: httpParams,
      responseType: responseType,
      reportProgress: true,
      observe: 'events',
    });
  }

  static isHttpResponse<T>(event: HttpEvent<T>): event is HttpResponse<T> {
    return event.type === HttpEventType.Response;
  }

  static isHttpProgressEvent(event: HttpEvent<unknown>): event is HttpProgressEvent {
    return (
      event.type === HttpEventType.DownloadProgress || event.type === HttpEventType.UploadProgress
    );
  }

  static isNotEmpty(object: any): boolean {
    return !ApiService.isEmpty(object);
  }

  static isEmpty(object: any): boolean {
    return (
      object === null ||
      object === undefined ||
      object === '' ||
      object === 'null' ||
      (typeof object === 'object' && Object.keys(object).length === 0)
    );
  }
}
