// function containsDuplicate2(nums,k)
// {
//     for(let i =0;i<nums.length;i++)
//     {
//         for(let j=i+1;j<nums.length;j++)
//         {
//             if(nums[i] === nums[j] && Math.abs(i-j)<=k)
//             {
//                 return true;
//             }
//         }
//     }
//     return false;
// }

function containsDuplicate2(nums,k)
{
    const map = new Map();
    for(let i = 0; i < nums.length; i++)
    {
        if(map.has(nums[i]))
        {
            const previousIdx = map.get(nums[i]);
            if(i - previousIdx <= k)
            {
                return true;
            }
        }
        map.set(nums[i],i);
    }
    return false;
}

const nums = [1,2,3,1] //[1,2,3,1,2,3] k=2
const k = 3;
const result = containsDuplicate2(nums,k);
console.log(result);
