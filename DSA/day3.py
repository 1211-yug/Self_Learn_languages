# Function square(n) banavo je number no square return kare.

def square(n):
    return n*n

result = square(4)
print(result)

# Function find_min(nums) banavo je list no minimum return kare (Day 2 no code vapro).

def find_min(nums):
    minimum = nums[0]
    for n in nums:
        if n < minimum:
            minimum = n
    return minimum

print(find_min([4, 9, 2, 7]))

# Function sum_list(nums) banavo je list na badha numbers no sum return kare.

def sum_list(nums):

    total = 0
    for i in nums:
        total = total + i
    return total

print(sum_list([4,6,6,4,6]))

# Function count_char(s, ch) banavo je string ma koi character keta vaar aave che te return kare. Jemke count_char("banana", "a") → 3

def count_char(s, ch):
    count = 0
    for c in s:
        if c == ch:
            count = count + 1
    return count

print(count_char("banana", "a"))

# Function reverse_string(s) banavo je string ne ulti kare (slicing vagar, loop thi try karo, hint: nava string ma darek character aagal add karo).

def reverse_string(s):
    rev = ""
    for c in s:
        rev = c + rev
    return rev

print(reverse_string("hello"))

# Bonus: Function is_even(n) banavo je True ke False return kare.

def is_even(n):
    return n % 2 == 0

print(is_even(4))
print(is_even(7))


