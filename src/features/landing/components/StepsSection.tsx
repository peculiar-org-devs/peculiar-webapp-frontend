import { Link } from '@tanstack/react-router'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// `position` places each step on the zigzag path, which only shows from xl up
const STEPS = [
  {
    title: 'Find Vendor of Your Choice',
    text: 'Browse trusted vendors, compare profiles, and hire the right expert in minutes.',
    position: 'xl:left-2.5 xl:top-0 xl:w-[949px]',
  },
  {
    title: 'Pay Into Escrow',
    text: 'Secure your payment in escrow and release funds only when the agreed work is completed to your satisfaction.',
    position:
      'xl:left-[136px] xl:right-0 xl:top-[326px] xl:flex-row-reverse xl:justify-between',
  },
  {
    title: 'Vendor Delivers',
    text: 'Check the completed work and confirm that it meets your expectations before payment is released.',
    position: 'xl:left-0 xl:top-[691px] xl:w-[917px]',
  },
]

function StepNumber({ number }: { number: number }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-[216px] w-[289px] shrink-0 max-xl:-my-6 max-xl:scale-75"
    >
      <img
        src="/landing/step-base.svg"
        alt=""
        className="absolute -left-1 top-[169px] max-w-none"
      />
      <img
        src="/landing/step-pentagon.svg"
        alt=""
        className="absolute left-[44.5px] top-1 max-w-none"
      />
      <span className="absolute inset-x-0 top-0 text-center text-[80px] font-bold leading-[171px] text-primary-400">
        {number}
      </span>
    </div>
  )
}

export default function StepsSection() {
  return (
    <section className="bg-yellow-light px-4 py-16 sm:px-8">
      <h2 className="mx-auto w-fit border-b-2 border-primary-400 pb-4 text-center text-3xl font-bold tracking-tight lg:text-[40px] lg:leading-[60px]">
        How Does It Work?
      </h2>

      <div className="relative mx-auto mt-16 max-w-[1119px] xl:mt-20 xl:h-[907px]">
        <img
          src="/landing/step-line-1.svg"
          alt=""
          className="absolute left-[289px] top-[191px] hidden max-w-none xl:block"
        />
        <img
          src="/landing/step-line-2.svg"
          alt=""
          className="absolute left-[142px] top-[518px] hidden max-w-none xl:block"
        />
        <ol className="flex flex-col gap-10 xl:block">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className={cn(
                'flex flex-col items-center gap-6 md:flex-row xl:absolute',
                step.position,
              )}
            >
              <StepNumber number={i + 1} />
              <div className="max-w-[660px] border-l border-primary-400/50 pl-4">
                <h3 className="text-2xl lg:text-[32px] lg:leading-[44px]">
                  {step.title}
                </h3>
                <p className="mt-1 text-lg text-ink-muted lg:text-2xl">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-16 flex justify-center">
        <Link
          to="/how-it-works"
          className={cn(
            buttonVariants({ variant: 'outline', size: 'xl' }),
            'w-72 rounded-full border-primary-400 font-bold text-primary-400 shadow-md',
          )}
        >
          Learn More
        </Link>
      </div>
    </section>
  )
}
