import React from 'react'
import './Educations.css'
import Educations_Data from '../../assets/educations_data'

const Educations = () => {
  return (
    <div id='educations' className='educations'>
        <div className="education-title">
            <h1>Education Background</h1>
        </div>
        <div className="educations-container">
            {Educations_Data.map((education,index)=>{
                return <div key={index} className='educations-format'>
                    <h3>{education.ed_no}</h3>
                    <h2>{education.ed_name}</h2>
                    <h4>{education.ed_grade}</h4>
                    <p>{education.ed_desc}</p>
                </div>
            })}
        </div>
    </div>
  )
}

export default Educations