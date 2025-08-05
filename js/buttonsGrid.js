var btn5 = document.getElementById("btn5");

let ids = [1,2,3,6,9,8,7,4];
let nums = [1,2,3,6,9,8,7,4];

btn5.onclick = function() {

    let pop = nums.pop();
    nums.unshift(pop);
    
    for(let i = 0; i < 8; i++) {
        let temp = document.getElementById("btn" + ids[i]);
        temp.innerHTML = nums[i]
    }


}


/*
1 1
2 2
3 3
4 4
5 -
6 6
7 7
8 8
9 9
--
1 4
2 1
3 2
4 7
5 -
6 3
7 8
8 9
9 6
-----
1 7
2 4
3 1
4 8
5 -
6 2
7 9
8 6
9 3
*/




