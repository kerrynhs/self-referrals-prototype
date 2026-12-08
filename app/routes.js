import express from 'express'
import patientData from './data/worklist-dummy-data.json' with { type: 'json' }

const router = express.Router()

// Pass worklist dummy data into SR worklist page
router.get('/open-sr-worklist.html', (req, res) => {
  const rows = patientData.map(patient => [
    {
      html: `<a href="/sr-overview.html">${patient.referralReferenceNumber}</a>`
    },
    {
      text: patient.patientName
    },
    {
      text: patient.nhsNumber
    },
    {
      text: patient.priority
    },
    {
      text: patient.assignedClinician
    },
    {
      text: patient.dateReceived
    },
    {
      text: patient.triageStatus
    },
    {
      text: patient.speciality
    }
  ])

  res.render('open-sr-worklist.html', {
    rows
  })

})

// Data routes

router.post('/accept-referral-answer', function (req, res) {

  // Read the radio value using the 'name' attribute from your macro
  const acceptReferralAnswer = req.session.data.acceptReferralAnswer

  // Optional: branch to different pages based on the selection
  if (acceptReferralAnswer === 'Yes') {
    res.redirect('/accept-cya')
  } else if (acceptReferralAnswer === 'No') {
    res.redirect('/reject-referral')
  } else {
    res.redirect('/check-answers')
  }
})


export default router