# User pase thi number lyo ane kaho ke te even che ke odd (hint: % 2).
num = int(input("Enter a number :- "))

if(num % 2 == 0):
    print("Even number")
else:
    print("Odd number")

# 1 thi 10 sudhi na badha numbers print karo.

for i in range(1, 11):
    print(i)

# User pase thi number n lyo ane 1 thi n no sum kaadho

n = int(input("Enter a number :- "))

total = 0

for i in range(1, n + 1):
    total = total + i
    
print("Sum:", total)

# 5 no paheda (table) print karo (5 x 1 = 5 ... 5 x 10 = 50)

num = 5 

for i in range(1,11):
    print(f"{num} X {i} = {num*i}")

# List [3, 8, 1, 9, 4] ma thi sauthi nano (minimum) number shodho.

nums = [3, 8, 1, 9, 4]
minimum = nums[0]

for n in nums:
    if n < minimum:
        minimum = n

print(minimum)
