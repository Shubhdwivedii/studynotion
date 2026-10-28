import React from 'react'
import HighlightText from './HighlightText'
import CTAButton from './CTAButton'
import { FaArrowRight } from 'react-icons/fa'
import {TypeAnimation} from 'react-type-animation'

const CodeBlocks = ({position, heading, subHeading, ctabtn1, ctabtn2, lineFirst, firstColor, codeColor, codeblock, backgroundGradient}) => {
  return (
    <div className={`flex ${position} mx-auto px-5 gap-24.5 my-20`}>
        <div className='flex flex-col gap-3 w-118'>
            <p className='text-richblack-5 font-semibold text-4xl leading-11 tracking-[-2px] '>{heading}</p>
            <p className='font-medium text-base leading-6 text-richblack-300'>{subHeading}</p>
            <div className='flex gap-6 pt-13'>
                <CTAButton active={true} linkto={ctabtn1.linkto}>
                    <div className='flex gap-2 items-center'>
                        {ctabtn1.btnText}
                        <FaArrowRight />
                    </div>
                </CTAButton>
                <CTAButton active={false} linkto={ctabtn2.linkto}>
                    {ctabtn2.btnText}
                </CTAButton>
            </div>
        </div>
        <div className='relative border border-[#FFFFFF]/22 flex h-fit flex-row w-full py-2 lg:w-125'>
            <div className={`absolute h-40 -left-3 w-82 bg-linear-to-r ${position === "lg:flex-row-reverse" ? "from-[#1FA2FF] via-[#12D8FA] to-[#A6FFCB]" : "from-[#8A2BE2] via-[#FFA500] to-[#F8F8FF]"} rounded-full blur-[68px] opacity-34`}></div>
            <div className='flex flex-col text-center w-1/10 font-mono text-sm font-bold text-richblack-400 leading-5.5 tracking-[-12%]'>
                <p>1</p>
                <p>2</p>
                <p>3</p>
                <p>4</p>
                <p>5</p>
                <p>6</p>
                <p>7</p>
                <p>8</p>
                <p>9</p>
                <p>10</p>
                <p>11</p>
            </div>
            <div className='flex flex-col font-mono font-bold text-[12px] leading-5.5'>
                <TypeAnimation
                    sequence={[lineFirst]}
                    omitDeletionAnimation={true}
                    cursor={true}
                    style={
                        {
                            whiteSpace: "pre-line",
                            display: "block",
                            color:"#E7BC5B"
                            
                        }
                        
                    }
                />
                <div className='text-white'>
                    <TypeAnimation
                        sequence={[codeblock, 5000, ""]}
                        repeat={Infinity}
                        omitDeletionAnimation={true}
                        cursor={true}
                        style={
                            {
                                whiteSpace: "pre-line",
                                display: "block",
                            }
                            
                        }
                    />
                </div>
            </div>
        </div>
    </div>
    
  )
}

export default CodeBlocks
