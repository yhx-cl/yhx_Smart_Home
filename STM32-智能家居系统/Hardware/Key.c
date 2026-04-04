#include "stm32f10x.h"                  // Device header
#include "delay.h"

unsigned char Key_KeyNumber;

void Key_Init(void)
{
	RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOA, ENABLE);
	
	GPIO_InitTypeDef GPIO_InitStructure;
	GPIO_InitStructure.GPIO_Mode = GPIO_Mode_IPU;
	GPIO_InitStructure.GPIO_Pin = GPIO_Pin_4 | GPIO_Pin_5 | GPIO_Pin_11 | GPIO_Pin_12;
	GPIO_InitStructure.GPIO_Speed = GPIO_Speed_50MHz;
	GPIO_Init(GPIOA, &GPIO_InitStructure);
}

uint8_t Key_GetNum(void)
{
	uint8_t KeyNum = 0;
	if (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_4) == 0)
	{
		Delay_ms(5);
		while (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_4) == 0);
		KeyNum = 3;
	}
	if (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_5) == 0)
	{
		Delay_ms(5);
		while (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_5) == 0);
		KeyNum = 4;
	}
	if (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_11) == 0)
	{
		Delay_ms(5);
		while (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_11) == 0);
		KeyNum = 1;
	}
	if (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_12) == 0)
	{
		Delay_ms(5);
		while (GPIO_ReadInputDataBit(GPIOA, GPIO_Pin_12) == 0);
		KeyNum = 2;
	}
	return KeyNum;
}