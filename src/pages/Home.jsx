import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import HighlightText from '../components/core/HomePage/HighlightText'
import CTAButton from '../components/core/HomePage/CTAButton'
import Banner from '../assets/Images/banner.mp4'
import CodeBlocks from '../components/core/HomePage/CodeBlocks'
import Logo1 from '../assets/TimeLineLogo/Logo1.svg'
import Logo2 from '../assets/TimeLineLogo/Logo2.svg'
import Logo3 from '../assets/TimeLineLogo/Logo3.svg'
import Logo4 from '../assets/TimeLineLogo/Logo4.svg'
import TIMEIMAGE from '../assets/Images/TimelineImage.png'
import KNOWYPROGRESS from '../assets/Images/Know_your_progress.svg'
import COMPAREWOTHERS from '../assets/Images/Compare_with_others.svg'
import PLANYLESSONS from '../assets/Images/Plan_your_lessons.svg'

const Home = () => {
  return (
    <div>
      <div className='flex flex-col gap-9 bg-richblack-900'>
        <div className='mx-auto relative flex flex-col w-11/12 items-center text-white justify-between gap-9 mt-15'>
          <Link to={'/signup'}>
            <div className='bg-richblack-800 hover:scale-95 transition-all duration-200 p-1 h-11 w-58.75 mx-auto shadow-[inset_0_-1px_0_0_rgba(255,255,255,0.18)] rounded-[500px] group'>
              <div className='text-richblack-200 flex items-center justify-center gap-2.5 py-1.5 px-4.5 group-hover:bg-richblack-900 rounded-[100px]'>
                <p className='font-inter font-medium text-base leading-6'>Become an Instructor</p>
                <FaArrowRight size={12} />
              </div>
            </div>
          </Link>

          <div className='flex flex-col gap-4'>
            <div className='font-inter text-richblack-5 font-semibold text-4xl leading-11 tracking-[-2px] text-center'
            >
              Empower Your Future with 
              <HighlightText text={"Coding Skills"} />
            </div>
            <p className='font-medium text-base leading-6 text-center text-richblack-300 w-[53%] mx-auto'>With our online coding courses, you can learn at your own pace, from anywhere in the world, and get access to a wealth of resources, including hands-on projects, quizzes, and personalized feedback from instructors. </p>
          </div>

          <div className='h-12 flex gap-6'>
            <CTAButton active={true} linkto={'/signup'}>
              Learn More
            </CTAButton>
            <CTAButton active={false} linkto={'/login'}>
              Book a Demo
            </CTAButton>
          </div>

        
        </div>
        <div className="relative mt-4 w-full mb-3 flex justify-center">
          {/* Glow */}
          <div
            className="
              absolute
              left-1/2
              top-1/3
              -translate-x-1/2
              -translate-y-1/2
              w-210
              h-87.5
              rounded-full
              bg-linear-to-r
              from-[#9CECFB]
              via-[#65C7F7]
              to-[#0052D4]
              opacity-40
              blur-[120px]
            "
          />

          {/* Video */}
          <video
            muted
            loop
            autoPlay
            className="relative z-10 h-122.75 w-217.75 mx-auto shadow-[17px_18px_0_0_#F5F5F5]"
          >
            <source src={Banner} type="video/mp4" />
          </video>
        </div>

        <div className='mx-auto flex flex-col gap-4'>
          <CodeBlocks 
            position={"lg:flex-row"}
            heading={
              <div className='text-4xl font-semibold'>
                Unlock your <HighlightText text={'coding potential'}/> with our online courses.
              </div>
            }
            subHeading={"Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."}
            ctabtn1={
              {
                btnText: "Try it Yourself",
                linkto: "/signup",
                active: true
              }
            }
            ctabtn2={
              {
                btnText: "Learn More",
                linkto: "/login",
                active: false
              }
            }
            lineFirst={
              `<!DOCTYPE html>`
            }
            codeblock={`<html>\nhead><title>Example</\ntitle><linkrel="stylesheet"href="styles.css">\n/head>\nbody>\nh1><ahref="/">Header</a>\n/h1>\nnav><ahref="one/">One</a><ahref="two/">Two</\na><ahref="three/">Three</a>\n/nav>`}
            codeColor={"text-brown-100"}
          />
          <CodeBlocks 
            position={"lg:flex-row-reverse"}
            heading={
              <div className='text-4xl font-semibold'>
                Start <HighlightText text={`coding`}/>
                <br />
                <HighlightText text={`in seconds`} />
              </div>
            }
            subHeading={
              <div>
                <p>{`Go ahead, give it a try. Our hands-on learning environment `}</p>
                <p>{`means you'll be writing real code from your very first lesson.`}</p>
              </div>
              
            }
            ctabtn1={
              {
                btnText: "Continue Lesson",
                linkto: "/signup",
                active: true
              }
            }
            ctabtn2={
              {
                btnText: "Learn More",
                linkto: "/login",
                active: false
              }
            }
            lineFirst={
              `<!DOCTYPE html>`
            }
            firstColor={"text-white"}
            codeblock={
              `<html>\nhead><title>Example</\ntitle><linkrel="stylesheet"href="styles.css">\n/head>\nbody>\nh1><ahref="/">Header</a>\n/h1>\nnav><ahref="one/">One</a><ahref="two/">Two</\na><ahref="three/">Three</a>\n/nav>`}
            codeColor={"text-brown-100"}
          />
        </div>
      </div>

      <div className='bg-pure-greys-5 text-richblack-700'>
        <div className='homepage_bg h-70'>
          <div className='flex w-11/12 max-w-maxContent items-center justify-center gap-5 mx-auto'>
            <div className='h-69'></div>
            <div className='flex gap-7 text-white'>
              <CTAButton active={true} linkto={'/signup'}>
                Explore Full Catalog
                <FaArrowRight />
              </CTAButton>
              <CTAButton active={false} linkto={'/signup'}>
                Learn More
              </CTAButton>
            </div>
          </div>

          <div className='w-11/12 max-w-maxContent mx-auto flex flex-col items-center justify-center'>
            <div className='flex gap-17 mt-18 mb-14'>
              <div className='font-semibold text-4xl font-inter leading-11 tracking-[-0.02em] w-[45%]'>
                Get the skills you need for a
                {/* <br /> */}
                <HighlightText text={'job that is in demand.'} />
              </div>

              <div className='flex flex-col items-start gap-10 h-auto w-[40%]'>
                <p className='font-medium text-base leading-6'>
                  The modern StudyNotion is the dictates its own terms. Today, to be a competitive specialist requires more than professional skills.
                </p>
                <div>
                  <CTAButton active={true} linkto={'/login'}>Learn More</CTAButton>
                </div>
              </div>
            </div>

            <div className='w-full flex flex-row bg-pure-greys-5 justify-between items-center gap-10'>
              <div className='flex flex-col ml-7'>
                <div className='flex gap-5'>
                  <div className='bg-white h-13 w-13 rounded-full flex items-center justify-center shadow-[0px_0px_62px_0px_rgba(0,0,0,0.12)]'>
                    <img src={Logo1} width={16} height={24} alt="logo1" />
                  </div>
                  <div className='flex flex-col gap-1 font-normal font-inter text-sm leading-5.5 '>
                    <div className='font-semibold leading-6.5 font-inter text-lg'>Leadership</div>
                    <p>Fully committed to the success company</p>
                  </div>
                </div>
                <div className='h-10.5 mt-3 mb-3 ml-6 border-l border-dashed border-richblack-100'></div>
                <div className='flex gap-5'>
                  <div className='bg-white h-13 w-13 rounded-full flex items-center justify-center shadow-[0px_0px_62px_0px_rgba(0,0,0,0.12)]'>
                    <img src={Logo2} width={24} height={22} alt="logo1" />
                  </div>
                  <div className='flex flex-col gap-1 font-normal font-inter text-sm leading-5.5 '>
                    <div className='font-semibold leading-6.5 font-inter text-lg'>Responsibility</div>
                    <p>Students will always be our top priority</p>
                  </div>
                </div>
                <div className='h-10.5 mt-3 mb-3 ml-6 border-l border-dashed border-richblack-100'></div>
                <div className='flex gap-5'>
                  <div className='bg-white h-13 w-13 rounded-full flex items-center justify-center shadow-[0px_0px_62px_0px_rgba(0,0,0,0.12)]'>
                    <img src={Logo3} width={24} height={24} alt="logo1" />
                  </div>
                  <div className='flex flex-col gap-1 font-normal font-inter text-sm leading-5.5 '>
                    <div className='font-semibold leading-6.5 font-inter text-lg'>Flexibility</div>
                    <p>The ability to switch is an important skills</p>
                  </div>
                </div>
                <div className='h-10.5 mt-3 mb-3 ml-6 border-l border-dashed border-richblack-100'></div>
                <div className='flex gap-5'>
                  <div className='bg-white h-13 w-13 rounded-full flex items-center justify-center shadow-[0px_0px_62px_0px_rgba(0,0,0,0.12)]'>
                    <img src={Logo4} width={19} height={19} alt="logo1" />
                  </div>
                  <div className='flex flex-col gap-1 font-normal font-inter text-sm leading-5.5 '>
                    <div className='font-semibold leading-6.5 font-inter text-lg'>Solve the problem</div>
                    <p>Code your way to a solution</p>
                  </div>
                </div>
              </div>
              <div className='relative flex items-center justify-center'>
                <div className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-180
              h-70
              z-0
              rounded-full
              bg-linear-to-r
              from-[#9CECFB]
              via-[#65C7F7]
              to-[#0052D4]
              opacity-70
              blur-[68px]
            "></div>
                <div className='absolute bg-caribbeangreen-700 w-[71%] mx-auto top-[89%] z-10 flex items-center h-28 justify-between px-10'>
                  <div className='flex gap-6'>
                  <div className='text-white text-4xl font-bold font-inter leading-11'>10</div>
                    <div className='flex flex-col text-sm font-medium font-inter leading-5.5 text-caribbeangreen-300'>
                      <p>YEARS</p>
                      <p>EXPERIENCE</p>
                    </div>
                  </div>
                  <div className='h-11 w-px bg-caribbeangreen-500'></div>
                  <div className='flex gap-6'>
                    <div className='text-white text-3xl font-bold font-inter leading-11'>250</div>
                    <div className='flex flex-col text-sm font-medium font-inter leading-5.5 text-caribbeangreen-300'>
                      <p>TYPES OF</p>
                      <p>COURSES</p>
                    </div>
                  </div>
                </div>
                <img className='z-1' src={TIMEIMAGE} alt="image" />
              </div>
            </div>
          </div>

          <div className='w-11/12 max-w-maxContent mx-auto flex flex-col items-center justify-center bg-pure-greys-5 mt-35 gap-8'>
            <div className='w-full flex flex-col justify-center items-center px-65 gap-3'>
              <div className='font-inter font-semibold text-4xl leading-11 tracking-[-0.02]'>Your swiss knife for <HighlightText text={'learning any language'} /> </div>

              <p className='text-lg leading-6 font-medium text-center text-richblack-700'>
                Using spin making learning multiple languages easy. with 20+ languages realistic voice-over, progress tracking, custom schedule and more.
              </p>
            </div>

            <div className='relative flex mx-auto justify-center gap-59'>
              <img className='z-5 min-h-90' width={387} src={KNOWYPROGRESS} alt="Know your progress" />
              <img width={457} className='absolute top-1/150 z-8' src={COMPAREWOTHERS} alt="compare with others" />
              <img className='z-10' width={427} src={PLANYLESSONS} alt="Plan your lessons" />
            </div>

            <div className='mt-15'>
              <CTAButton active={true} linkto={'signup'}>Learn More</CTAButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
