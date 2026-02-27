import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect, beforeEach } from 'vitest'
import Book from '../Book'

// Wrapper component for React Router
const BookWrapper = () => (
  <BrowserRouter>
    <Book />
  </BrowserRouter>
)

describe('Book Component - Complete Booking Flow', () => {
  let user

  beforeEach(() => {
    user = userEvent.setup()
  })

  describe('Initial State', () => {
    it('should render location selection as first step', () => {
      render(<BookWrapper />)

      expect(screen.getByText('Select Your Location')).toBeInTheDocument()
      expect(screen.getByText('Which area would you like to take driving lessons in? Choose your location to see available instructors.')).toBeInTheDocument()
      expect(screen.getByText('Halton Region')).toBeInTheDocument()
      expect(screen.getByText('Kitchener-Waterloo')).toBeInTheDocument()
      expect(screen.getByText('Greater Toronto Area')).toBeInTheDocument()
    })

    it('should show correct progress bar state initially', () => {
      render(<BookWrapper />)

      const step1 = screen.getByText('Location').closest('button')
      const step2 = screen.getByText('Instructor').closest('button')
      const step3 = screen.getByText('Package').closest('button')
      const step4 = screen.getByText('Schedule').closest('button')

      expect(step1).toHaveClass('active')
      expect(step2).not.toHaveClass('active')
      expect(step3).not.toHaveClass('active')
      expect(step4).toHaveClass('disabled')
    })
  })

  describe('Location Selection', () => {
    it('should navigate to instructor selection when location is clicked', async () => {
      render(<BookWrapper />)

      const haltonLocation = screen.getByText('Halton Region').closest('.location-card')
      await user.click(haltonLocation)

      await waitFor(() => {
        expect(screen.getByText('Instructors in Halton Region')).toBeInTheDocument()
        expect(screen.getByText('Choose your preferred instructor to book your driving lesson')).toBeInTheDocument()
      })
    })

    it('should update progress bar after location selection', async () => {
      render(<BookWrapper />)

      const haltonLocation = screen.getByText('Halton Region').closest('.location-card')
      await user.click(haltonLocation)

      await waitFor(() => {
        const step1 = screen.getByText('Location').closest('button')
        const step2 = screen.getByText('Instructor').closest('button')

        expect(step1).toHaveClass('completed')
        expect(step2).toHaveClass('active')
      })
    })
  })

  describe('Instructor Selection', () => {
    beforeEach(async () => {
      render(<BookWrapper />)
      const haltonLocation = screen.getByText('Halton Region').closest('.location-card')
      await user.click(haltonLocation)
    })

    it('should display correct instructors for selected location', async () => {
      await waitFor(() => {
        // Halton region should show Sarah Johnson and Emma Rodriguez
        expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
        expect(screen.getByText('Emma Rodriguez')).toBeInTheDocument()
        // Michael Chen should not be shown (he's in KW and GTA, not Halton)
        expect(screen.queryByText('Michael Chen')).not.toBeInTheDocument()
      })
    })

    it('should navigate to package selection when instructor is selected', async () => {
      await waitFor(() => {
        expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
      })

      const selectSarahButton = screen.getByText('Select Sarah').closest('button')
      await user.click(selectSarahButton)

      await waitFor(() => {
        expect(screen.getByText('Choose Your Package')).toBeInTheDocument()
        expect(screen.getByText('Select the driving package that best fits your needs and experience level')).toBeInTheDocument()
      })
    })

    it('should update progress bar after instructor selection', async () => {
      await waitFor(() => {
        expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
      })

      const selectSarahButton = screen.getByText('Select Sarah').closest('button')
      await user.click(selectSarahButton)

      await waitFor(() => {
        const step2 = screen.getByText('Instructor').closest('button')
        const step3 = screen.getByText('Package').closest('button')

        expect(step2).toHaveClass('completed')
        expect(step3).toHaveClass('active')
      })
    })
  })

  describe('Package Selection', () => {
    beforeEach(async () => {
      render(<BookWrapper />)

      // Select Halton Region
      const haltonLocation = screen.getByText('Halton Region').closest('.location-card')
      await user.click(haltonLocation)

      // Select Sarah Johnson
      await waitFor(() => {
        expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
      })
      const selectSarahButton = screen.getByText('Select Sarah').closest('button')
      await user.click(selectSarahButton)
    })

    it('should display all package options', async () => {
      await waitFor(() => {
        expect(screen.getByText('Beginner Package')).toBeInTheDocument()
        expect(screen.getByText('Standard Package')).toBeInTheDocument()
        expect(screen.getByText('Premium Package')).toBeInTheDocument()
        expect(screen.getByText('Most Popular')).toBeInTheDocument()
      })
    })

    it('should show correct pricing for packages', async () => {
      await waitFor(() => {
        expect(screen.getByText('$599')).toBeInTheDocument()
        expect(screen.getByText('$699')).toBeInTheDocument() // original price
        expect(screen.getByText('$899')).toBeInTheDocument()
        expect(screen.getByText('$1299')).toBeInTheDocument()
      })
    })

    it('should navigate to schedule when package is selected', async () => {
      await waitFor(() => {
        expect(screen.getByText('Standard Package')).toBeInTheDocument()
      })

      const selectStandardButton = screen.getByText('Select Standard Package').closest('button')
      await user.click(selectStandardButton)

      await waitFor(() => {
        expect(screen.getByText('Schedule Your Lesson')).toBeInTheDocument()
        expect(screen.getByText('Pick your preferred dates and times for your driving lessons')).toBeInTheDocument()
      })
    })
  })

  describe('Complete Booking Flow Validation', () => {
    it('should maintain correct selections throughout the entire flow', async () => {
      render(<BookWrapper />)

      // Step 1: Select Kitchener-Waterloo location
      const kwLocation = screen.getByText('Kitchener-Waterloo').closest('.location-card')
      await user.click(kwLocation)

      await waitFor(() => {
        expect(screen.getByText('Instructors in Kitchener-Waterloo')).toBeInTheDocument()
      })

      // Step 2: Select Michael Chen (available in KW)
      await waitFor(() => {
        expect(screen.getByText('Michael Chen')).toBeInTheDocument()
      })
      const selectMichaelButton = screen.getByText('Select Michael').closest('button')
      await user.click(selectMichaelButton)

      await waitFor(() => {
        expect(screen.getByText('Choose Your Package')).toBeInTheDocument()
      })

      // Step 3: Select Premium Package
      await waitFor(() => {
        expect(screen.getByText('Premium Package')).toBeInTheDocument()
      })
      const selectPremiumButton = screen.getByText('Select Premium Package').closest('button')
      await user.click(selectPremiumButton)

      // Step 4: Verify final selection summary
      await waitFor(() => {
        expect(screen.getByText('Schedule Your Lessons')).toBeInTheDocument()
        expect(screen.getByText('Location:')).toBeInTheDocument()
        expect(screen.getByText('Kitchener-Waterloo')).toBeInTheDocument()
        expect(screen.getByText('Instructor:')).toBeInTheDocument()
        expect(screen.getByText('Michael Chen')).toBeInTheDocument()
        expect(screen.getByText('Package:')).toBeInTheDocument()
        expect(screen.getByText('Premium Package - $1299')).toBeInTheDocument()
      })
    })

    it('should handle different location-instructor combinations correctly', async () => {
      render(<BookWrapper />)

      // Test GTA -> Sarah Johnson -> Beginner Package flow
      const gtaLocation = screen.getByText('Greater Toronto Area').closest('.location-card')
      await user.click(gtaLocation)

      await waitFor(() => {
        expect(screen.getByText('Instructors in Greater Toronto Area')).toBeInTheDocument()
        // Should show both Sarah Johnson and Michael Chen (both serve GTA)
        expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
        expect(screen.getByText('Michael Chen')).toBeInTheDocument()
        // Emma Rodriguez should not be shown (doesn't serve GTA)
        expect(screen.queryByText('Emma Rodriguez')).not.toBeInTheDocument()
      })

      const selectSarahButton = screen.getByText('Select Sarah').closest('button')
      await user.click(selectSarahButton)

      await waitFor(() => {
        expect(screen.getByText('Choose Your Package')).toBeInTheDocument()
      })

      const selectBeginnerButton = screen.getByText('Select Beginner Package').closest('button')
      await user.click(selectBeginnerButton)

      await waitFor(() => {
        expect(screen.getByText('Greater Toronto Area')).toBeInTheDocument()
        expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
        expect(screen.getByText('Beginner Package - $599')).toBeInTheDocument()
      })
    })
  })

  describe('Navigation and Back Button Functionality', () => {
    it('should allow navigation back through progress steps', async () => {
      render(<BookWrapper />)

      // Complete flow to package selection
      const haltonLocation = screen.getByText('Halton Region').closest('.location-card')
      await user.click(haltonLocation)

      await waitFor(() => {
        expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
      })

      // Test back button from instructor selection
      const backButton = screen.getByText('Locations').closest('button')
      await user.click(backButton)

      await waitFor(() => {
        expect(screen.getByText('Select Your Location')).toBeInTheDocument()
        expect(screen.getByText('Halton Region')).toBeInTheDocument()
      })
    })

    it('should allow clicking on progress bar to navigate', async () => {
      render(<BookWrapper />)

      // Navigate to instructor selection
      const haltonLocation = screen.getByText('Halton Region').closest('.location-card')
      await user.click(haltonLocation)

      await waitFor(() => {
        expect(screen.getByText('Instructors in Halton Region')).toBeInTheDocument()
      })

      // Click on step 1 in progress bar to go back to location selection
      const step1Button = screen.getByText('Location').closest('button')
      await user.click(step1Button)

      await waitFor(() => {
        expect(screen.getByText('Select Your Location')).toBeInTheDocument()
      })
    })
  })

  describe('Error States and Edge Cases', () => {
    it('should handle instructor filtering correctly for each location', async () => {
      render(<BookWrapper />)

      // Test Halton Region - should show Sarah and Emma, not Michael
      const haltonLocation = screen.getByText('Halton Region').closest('.location-card')
      await user.click(haltonLocation)

      await waitFor(() => {
        expect(screen.getByText('Sarah Johnson')).toBeInTheDocument()
        expect(screen.getByText('Emma Rodriguez')).toBeInTheDocument()
        expect(screen.queryByText('Michael Chen')).not.toBeInTheDocument()
      })

      // Go back and test KW - should show Michael and Emma, not Sarah
      const backButton = screen.getByText('Locations').closest('button')
      await user.click(backButton)

      await waitFor(() => {
        expect(screen.getByText('Kitchener-Waterloo')).toBeInTheDocument()
      })

      const kwLocation = screen.getByText('Kitchener-Waterloo').closest('.location-card')
      await user.click(kwLocation)

      await waitFor(() => {
        expect(screen.getByText('Michael Chen')).toBeInTheDocument()
        expect(screen.getByText('Emma Rodriguez')).toBeInTheDocument()
        expect(screen.queryByText('Sarah Johnson')).not.toBeInTheDocument()
      })
    })

    it('should maintain progress bar states correctly during navigation', async () => {
      render(<BookWrapper />)

      const haltonLocation = screen.getByText('Halton Region').closest('.location-card')
      await user.click(haltonLocation)

      // After location selection, step 1 should be completed, step 2 active
      await waitFor(() => {
        const step1 = screen.getByText('Location').closest('button')
        const step2 = screen.getByText('Instructor').closest('button')
        const step3 = screen.getByText('Package').closest('button')

        expect(step1).toHaveClass('completed')
        expect(step2).toHaveClass('active')
        expect(step3).not.toHaveClass('active')
        expect(step3).toHaveClass('disabled')
      })
    })
  })
})