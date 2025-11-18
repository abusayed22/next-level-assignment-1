# Qustion 01: What are some differences between interfaces and types in TypeScript?

# Ans 01: interface ar ts ekoi kaj kore thake. tara muloto data structure define kore thake.tobe kicu parthekhho ar subedao royese. interface jodi same nam e 2 bar difine kore tahole error na diye value jog kore ney abong define korar somoy o eksathe use kora jay.
**code**
interface User{ name: string}
interface User{ age: number}
**code**
# interface muloto specipic object define kore. abar type hocce complex type define kore thake jemn type er modde union use kora jay. type ta onk besi customize kora jay & extra kicu dise. jar karone type ta besi powerfull.

# syntax:
    interface A {...}
    type A ={...}







# Question 02: Provide an example of using union and intersection types in TypeScript.
# Ans 02:  union mane hocce | (khamba) jemon - string | number ja ekta type option value dey.ar intersection & er moto kaj kore thake. jemon jora lagano. jemon 2 ta interface niye 2 rokom define k abar jora lagiyea abar define kora hoy. jdi sohoj kore boli |(kamba) mane optional ar intersection mane atar moto jora lagano.
# intersection:
    interface A {...}
    interface B ={...}
    type C = A & B
# union:
    string | number | undefined
