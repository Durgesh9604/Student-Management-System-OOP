y = int(input())
y = y + 1

while True:
    s = str(y)
    if len(set(s)) == 4:
        print(y)
        break
    
    y += 1