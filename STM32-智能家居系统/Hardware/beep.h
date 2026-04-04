#ifndef _BEEP_H_
#define _BEEP_H_

#define BEEP_ON		0

#define BEEP_OFF	1

extern _Bool beep_state;

void Beep_Init(void);
void Beep_Set(_Bool state);

#endif