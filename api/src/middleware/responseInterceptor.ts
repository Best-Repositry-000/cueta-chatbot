import { Injectable, NestInterceptor, ExecutionContext, CallHandler, } from '@nestjs/common'; 
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T>{
    status: string,
    code: number,
    message: string,
    data: T
}

@Injectable()
export class responseInterceptor<T> implements NestInterceptor<T, Response<T>>{
    intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
        const ctx = context.switchToHttp();
        const response = ctx.getResponse();
        const statusCode = response.statusCode;

        let message = 'successful request';
        if (statusCode === 201) { message = 'resource created' } 

        return next.handle().pipe(
            map((data) => {
                return {
                    status: 'success',
                    code: statusCode,
                    message: message,
                    data: data
                }
            }) 
        );
    }
}