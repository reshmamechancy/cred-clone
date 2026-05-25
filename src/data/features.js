// moved this out of Features.jsx — was 60 lines of just data,
// component file was getting cluttered

import {
  FiCreditCard, FiGift, FiTrendingUp, FiZap, FiAward, FiPercent,
} from 'react-icons/fi'

export const features = [
  {
    icon: FiCreditCard,
    title: 'credit card bill payments',
    desc: 'pay any credit card bill with CRED. earn CRED coins on every rupee paid.',
    tag: 'pay & earn',
  },
  {
    icon: FiGift,
    title: 'rewards',
    desc: "unlock exclusive rewards from brands you actually love. starbucks, myntra, swiggy & more.",
    tag: 'redeem',
  },
  {
    icon: FiTrendingUp,
    title: 'credit score tracking',
    desc: 'check your credit score for free, every month. understand what moves it.',
    tag: 'monitor',
  },
  {
    icon: FiZap,
    title: 'UPI payments',
    desc: 'pay anyone, anywhere. instant UPI with CRED protect cover and zero ads.',
    tag: 'instant',
  },
  {
    icon: FiAward,
    title: 'CRED coins',
    desc: 'one coin for every rupee paid. spend coins on cashback, deals, and member-only drops.',
    tag: 'earn',
  },
  {
    icon: FiPercent,
    title: 'cashback & offers',
    desc: 'never pay full price again. unlock cashback on bills, food, fuel and shopping.',
    tag: 'save',
  },
]
