#ifndef _DHT11_H_
#define _DHT11_H_

typedef struct
{
	uint8_t  humi_int;		//湿度的整数部分
	uint8_t  humi_deci;	 	//湿度的小数部分
	uint8_t  temp_int;	 	//温度的整数部分
	uint8_t  temp_deci;	 	//温度的小数部分
	uint8_t  check_sum;	 	//校验和
		                 
}DHT11_Data_TypeDef;
extern DHT11_Data_TypeDef DHT11_Data;
extern double temp;
void DHT11_Init(void);
void DHT11_Mode_IPU(void);
void DHT11_Mode_OUT_PP(void);
uint8_t DHT11_ReceiveByte(void);
uint8_t DHT11_ReceiveData(DHT11_Data_TypeDef *DHT11_Data);

#endif