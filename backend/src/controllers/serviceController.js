import Service from '../models/Service.js'

export async function getAllServices(_, res) {
  try {
    const services = await Service.find()
    res.status(200).json(services)
  } catch (error) {
    console.error('Error retrieving services:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}

// Create a new service
export async function createService(req, res) {
  try {
    const { companyName, companyDescription} = req.body
    const newService = new Service({ companyName, companyDescription })

    const savedService = await newService.save();
    res.status(201).json(savedService)
  } catch (error) {
    console.error('Error creating service:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}

// Update an existing service by ID
export async function updateService(req, res) {
  try {
    const { companyName, companyDescription} = req.body
    const updatedService = await Service.findByIdAndUpdate(req.params.id, { companyName, companyDescription},  { new: true})

    if (!updatedService) {
        return res.status(404).json({message: "Can't find service."})
    }

    res.status(200).json(updatedService)

  } catch (error) {
    console.error('Error updating service:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}

// Delete a service by ID
export async function deleteService(req, res) {

  try {
    const deletedService = await Service.findByIdAndDelete(req.params.id)
    if (!deletedService) {
      return res.status(404).json({ message: 'Service not found' })
    }
    // 204 No Content is standard for a successful delete with no body
    res.status(204).end()
  } catch (error) {
    console.error('Error deleting service:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}
