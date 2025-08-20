import React from 'react'
import { Kanit } from "next/font/google";


const kanit = Kanit({
  subsets: ["latin"],
  weight: [ "400" ],
});


export default function Page() {
  return (
    <div>
        <h1>
             About Page
        </h1>
        <h3 className={kanit.className}> เกี่ยวกับเรา </h3>
        <h3> ยิ้นดีต้อนรับ </h3>
       <hr />
    <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit perspiciatis architecto tempora quibusdam animi eos asperiores, quidem dicta deserunt ducimus corporis eaque neque similique, molestias a fugiat vel. Voluptate, quos.
    </p>
    </div>
  );
}
