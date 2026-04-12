import { Link, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'

import Breadcrumb from '../../components/ui/layout/breadcrumb.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/layout/Cards.jsx'
import { classSchema } from '../../schema/index.js'
import { useCreateClass } from '../../hooks/useClasses.js'
import { useSubjects } from '../../hooks/useSubjects.js'
import { useUsers } from '../../hooks/useUsers.js'
import Select from '../../components/ui/layout/Select.jsx'

const ClassesCreate = () => {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm({
    resolver: zodResolver(classSchema),
    defaultValues: { status: 'active' },
  })

  const { mutateAsync } = useCreateClass()
  const { data: subjectData } = useSubjects({ mode: 'off' }, [])
  const { data: userData } = useUsers({ mode: 'off' }, [{ field: 'role', value: 'teacher' }])

  const subjects = subjectData?.data ?? []
  const teachers = userData?.data ?? []

  const onSubmit = async (data) => {
    console.log("submitting", data);
    try {
      await mutateAsync(data)
      navigate('/classes')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div>
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <Link
          to="/classes"
          className="p-1.5 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
        >
          <ArrowLeft size={16} />
        </Link>
        <h1 className="text-lg font-medium text-foreground">Create Class</h1>
      </div>

      <div className="h-px w-full bg-border my-4" />

      <div className="my-4 flex items-center">
        <Card className="class-form-card">
          <CardHeader className="relative z-10">
            <CardTitle className="text-2xl pb-0 font-bold">
              Fill out the form
            </CardTitle>
          </CardHeader>

          <div className="h-px w-full bg-gray-300 my-4" />

          <CardContent className="mt-7">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              {/* ── Basic Info ── */}
              <div className="space-y-4">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Basic Info
                </h2>

                {/* Name */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Class Name</label>
                  <input
                    {...register('name')}
                    placeholder="e.g. Morning Batch A"
                    className="w-full px-3 py-2 text-sm rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-150"
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive">{errors.name.message}</p>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Description</label>
                  <textarea
                    {...register('description')}
                    placeholder="Brief description of the class"
                    rows={3}
                    className="w-full px-3 py-2 text-sm rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-150 resize-none"
                  />
                  {errors.description && (
                    <p className="text-xs text-destructive">{errors.description.message}</p>
                  )}
                </div>
                  {/* Status */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Status</label>
                  <select
                    {...register('status')}
                    className="w-full px-3 py-2 text-sm rounded-md border border-border bg-background text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-150"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                  {errors.status && (
                    <p className="text-xs text-destructive">{errors.status.message}</p>
                  )}
                </div>

                
              </div>

              {/* ── Linked Data ── */}
              <div className="space-y-4 ">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Linked Data
                </h2>

                <div className='grid sm:grid-cols-2 gap-4'>
                  {/* Subject */}
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">Subject</label>
                    <Select
                    className="w-fit"
                    options={subjects.map((s) => ({ value: s.id, label: s.name }))}
                    placeholder="Select Subject"
                    onChange={(opt) => setValue('subjectId', opt.value, { shouldValidate: true })}
                    />
                    {errors.subjectId && (
                      <p className="text-xs text-destructive">{errors.subjectId.message}</p>
                    )}
                  </div>

                  {/* Teacher */}
                  <div className="space-y-1">
                    <label className=" text-sm font-medium text-foreground">Teacher</label>
                    <Select
                    className= "w-fit"
                    options={teachers.map((t) => ({ value: t.id, label: t.name }))}
                    placeholder="Select Teacher"
                    onChange={(opt) => setValue('teacherId', opt.value, { shouldValidate: true })}
                    />
                    {errors.teacherId && (
                      <p className="text-xs text-destructive">{errors.teacherId.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* ── Additional ── */}
              <div className="space-y-4">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Additional
                </h2>

                <div className='grid sm:grid-cols-2 gap-4'>
                  {/* Capacity */}
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">Capacity</label>
                    <input
                      {...register('capacity')}
                      type="number"
                      placeholder="e.g. 30"
                      className="w-full px-3 py-2 text-sm rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-150"
                    />
                    {errors.capacity && (
                      <p className="text-xs text-destructive">{errors.capacity.message}</p>
                    )}
                  </div>

                    {/* Invite Code */}
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">
                      Invite Code
                      <span className="ml-1 text-xs text-muted-foreground">(optional)</span>
                    </label>
                    <input
                      {...register('inviteCode')}
                      placeholder="e.g. ABC123"
                      className="w-full px-3 py-2 text-sm rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all duration-150"
                    />
                  </div>

                     {/* Schedules — commented out until schedule UI is built */}
                {/*
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Schedules</label>
                  // dynamic schedule rows go here
                  // each row: { day, startTime, endTime }
                </div>
                */}

                  
                </div>

                {/* Banner — commented out until Cloudinary is wired up */}
                {/*
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Banner Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files[0];
                      // upload to Cloudinary, then:
                      // setValue('bannerUrl', result.secure_url, { shouldValidate: true })
                      // setValue('bannerCldPubId', result.public_id, { shouldValidate: true })
                    }}
                    className="w-full px-3 py-2 text-sm rounded-md border border-border bg-background text-foreground"
                  />
                  {errors.bannerUrl && (
                    <p className="text-xs text-destructive">{errors.bannerUrl.message}</p>
                  )}
                </div>
                */}

               
              </div>

              <div className="h-px w-full bg-border my-2" />

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2 px-4 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isSubmitting ? 'Creating...' : 'Create Class'}
              </button>

            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ClassesCreate