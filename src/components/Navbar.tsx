import React, { useEffect, useState } from 'react'
import '../styles/Navbar.css'
import { useNavigate } from 'react-router-dom';
import { useAppStateContext } from '../hooks/useAppStateContext.tsx';

const Navbar = () => {
  const { dispatch } = useAppStateContext()

  const [show, setShow] = useState(false);
  const [showDropDown, setShowDropDown] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        setShow(true)
      } else {
        setShow(false)
      }
    })

    return window.removeEventListener("scroll", null as unknown as EventListener)
  }, [])

  return (
    <div className={`nav ${show && "nav_black"}`}>
      <img className='nav_logo'
        alt='Netflix Logo'
        src='https://upload.wikimedia.org/wikipedia/commons/e/ea/Netflix_Logomark.png?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original' />
      <img className='nav_avatar'
        alt='Netflix avatar'
        onClick={() => setShowDropDown(!showDropDown)}
        src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAY1BMVEUNfoD///8Ae30Ad3kAc3Xp8PD6/f3z+Pg1iYq919gAcHPh7OzB2toeg4Xo8vLe7OylxMVMlZaKtbY7j5BZnJ6fx8hzrK18r7GQvb6pzc5np6hJmpvV5eaCtrdFjY+vzc6cvL2XQRnhAAACmElEQVR4nO3YaXObMBAGYF0WYBD3qSrF//9XFnBiA45jREXazLzP5EtmssvqQEFLCAAAAAAAAAAAAADAD8DEefw5KjHfE0nKKjydgtp3XNaQuAvjU9Qo68Tcj+hVUu8Z0/PE6p5Y2IWyzKM3rcOqWBnPEtvNlTL3UCq1uxVkyTxxYzNc0dG52H75n9VULRJ7xCLxWS5iqXa1gCpZJs63J2a/lqE0stySTxOXq8TB9pni7So2cTRTvF4lNmp7bLouytGe4m9/UVRz0Ewxvb8oRlaxnas99Xv1BvUWoz2Hy9jM1ZGwOP8GpUViXi9GZPGOvLB6/SKrbcH6WWhcuDvRF8dybLcCjPe3uUoyl/+RZ2d6YrsrGKuvh6+Xuv12Yax5P9Wrwn6wXBT55aKZoxdvnbhkfNdgGef7ArckdvqRBgAAAADw0wzf2sd8bQ+Xk92BdRQahz3CWeZC7RotE3rqx0q3Xd4ptQ6pjKzvqoyr5qOnEJ9d11RMt2ivIxazxYaS2nuTUbpePxF8ZO6zjTdEJlQdzJsn0vXy8XtfxzPaZy82/fCuqSwNlx0qV52vGzFvzVAvyAshPp+wYc2EKJp+1faitHJc0tiXi5eP8MKqyRQZb/s309XfL/Pu5K0rkoGzZty8qsysH0S92PTppS7LYpCVukm7IPHkw99R2ZUHdSpIHT8+bnyilN5IflLNtfYq233uvsTJ2+NsvSJNvu/M3YpxooOH7fJVRWGf7f/vtBkXRbt1upJKc3F4RZNh4P6biZ9toKvhFWiLb5ijeV2c+7oNkicVmSAv/YMag1/XNZzZnBR12keRCU8jY6Kgv2ifTCfXt1d0L42Px7pS/kip99//E+zfzg0AAAAAAAAAAAAAAAAAAMAx/gCGohjmwq7n7QAAAABJRU5ErkJggg==' />
      {showDropDown && (
        <div className="dropdown">
          <span>John doe</span>
          <span onClick={() => dispatch({
            type: "Logout"
          })}>Logout</span>
        </div>
      )}
    </div>
  )
}

export default Navbar
