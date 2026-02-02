function leapYear(year)
{
    if (year % 2 === 0)
    {
        return true;
    }
    else{
        return false;
    }
}
const isyear = leapYear(2025)
console.log(isyear);
