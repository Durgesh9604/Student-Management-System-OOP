let heading = document.querySelector("h1");
let btn = document.querySelector("button");

let flag = 0;
btn.addEventListener("click",function()
{
    if(flag == 0)
    {
    heading.innerHTML="Hello, Durgesh!";
    flag = 1;
    }

    else
    {
        heading.innerHTML="Hello, Durgesh!";
        flag = 0;
    }

}
);