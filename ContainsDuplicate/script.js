// Brute Force Solution TC-O(n^2), SC- O(1)
// function containsDuplicate(nums)
// {
//     for(let i = 0; i < nums.length; i++)
//     {
//         for(let j = i + 1; j < nums.length; j++)
//         {
//             if(nums[i] == nums[j])
//             {
//                 return true;
//             }
//         }
//     }
//     return false
// }

function containsDuplicate(nums)
{
    const seen  = new Set()
    for(let num of nums)
    {
        if(seen.has(num))
        {
            return true;
        }
        seen.add(num);
    }
    return false
}

const nums = [1,2,3,4,1,4,5,1];
const result = containsDuplicate(nums);
console.log(result);