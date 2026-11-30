# def arrayII():
#     nums = [1,1,1,2,2,3]
#     new = []
#     for i in nums:
#         if i not in new:
#             new.append(i)
            
#         elif new.count(i) < 2:
#             new.append(i)
#     return len(new)
# print(arrayII())

def smaller_current():
    nums = [8, 1, 2, 2, 3]
    result = []

    for i in range(len(nums)):
        count_j = 0

        for j in range(len(nums)):
            if nums[i] > nums[j]:
                count_j += 1

        result.append(count_j)

    return result
# print(smaller_current())


def concatenate_array() :
    nums = [4,1]
    ans = []

    for num in nums:
        ans.append(num)
    
    revs = nums[::-1]
    for rev in revs:
        ans.append(rev)
        
    return ans
# print(concatenate_array())

def sperate():
    nums = [13, 25, 83, 77]
    new = []

    for num in nums:
        for digit in str(num):
            new.append(int(digit))
            
    return new
# print(sperate())


def sqaure_special() :
    nums = [2,7,1,19,18,3]
    total = 0
    n = len(nums)
    for i in range(1,n+1) :
        if n % i == 0:
            total += nums[i-1]**2
    return total 
# print(sqaure_special())

def sum_4():
    
    nums = [1,0,-1,0,-2,2]
    target = 0
    result = []
    
    for i in range(len(nums)):
        for j in range(i+1,len(nums)):
            for k in range(j+1,len(nums)):
                for z in range(k+1,len(nums)):
                    
                    if nums[i]+nums[j]+nums[k]+nums[z] == target :
                        quad = sorted([nums[i],nums[j],nums[k],nums[z]])
                        
                        if quad not in result:
                            result.append(quad)              
    return result
# print(sum_4())

def turancate():
    s = "Hello how are you Contestant".split()
    k = 4
    return " ".join(s[:k])
# print(turancate())


def min_avg() :
    nums = [7,8,3,4,15,13,4,1]
    nums.sort()
    
    result = []
    
    low = 0
    high = len(nums) - 1
    
    while(low < high):
        avg = (nums[low] + nums[high])/2
        result.append(avg)
        
        low += 1
        high -= 1
    
    return min(result)
        
print(min_avg())