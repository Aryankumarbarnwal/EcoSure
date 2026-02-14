const express = require('express')
const router = express.Router()
const Contact = require('../models/Contact')

// Submit contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, company, message, service } = req.body
    
    const newContact = new Contact({
      name,
      email,
      phone,
      company,
      message,
      service,
      date: new Date()
    })

    await newContact.save()
    
    // Here you would typically send an email notification
    console.log('New contact form submitted:', newContact)
    
    res.status(201).json({
      success: true,
      message: 'Thank you for contacting us. We will get back to you soon!'
    })
  } catch (error) {
    console.error('Error saving contact:', error)
    res.status(500).json({ 
      success: false, 
      message: 'Error submitting form. Please try again.' 
    })
  }
})

module.exports = router