import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';

export interface Response<T> {
  data: T;
  statusCode: number;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  T,
  Response<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    // lấy đối tượng response của express để đọc statusCode
    const statusCode = context.switchToHttp().getResponse().statusCode;
    // chạy controller, trả về kết quả dưới dạng Observable
    // pipe biến đổi kết quả đó. Ở đây ta gói nó thành {data, status}
    return next.handle().pipe(map((data) => ({ data, statusCode })));
  }
}
