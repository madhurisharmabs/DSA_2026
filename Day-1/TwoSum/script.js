var nums = [2,7,11,15];
var target = 9;
//Brute Force Solution TC- O(n^2) SC-O(1)
// function twoSum(nums, target)
// {
//     for(let i = 0; i < nums.length; i++)
//     {
//         for(let j=i+1;j<nums.length;j++)
//         {
//             if(nums[i]+nums[j] == target)
//             {
//                 return [i,j];
//             }
//         }
//     }
//     return [];
// }

//Hash Map Solution TC-O(n) SC- O(n) --Best Solution

function twoSum(nums, target)
{
    const map = new Map();
    for(let i = 0; i < nums.length; i++)
    {
        const complement = target - [nums[i]]

        if(map.has(complement))
        {
            return [map.get(complement),i];
        }
        map.set(nums[i],i);
    }
    return -1
}

// Object instead of Map TC-O(n) SC-O(n)

// function twoSum(nums, target)
// {
//     const obj = {};

//     for(let i = 0; i < nums.length; i++)
//     {
//         const complement = target - nums[i];
//         if(obj[complement] !== undefined)
//         {
//             return [obj[complement],i];
//         }
//         obj[nums[i]] = i;
//     }
//     return [];
// }




let result  = twoSum(nums, target)
console.log(result);