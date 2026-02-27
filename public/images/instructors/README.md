# Instructor Profile Images

## Image Requirements

Place instructor profile images in this directory with the following specifications:

### File Naming Convention:
- `instructor-1.jpg` - First instructor
- `instructor-2.jpg` - Second instructor
- `instructor-3.jpg` - Third instructor
- Add more as needed (instructor-4.jpg, instructor-5.jpg, etc.)

### Image Specifications:
- **Format**: JPG, PNG, or WebP
- **Size**: Minimum 200x200px, ideally 400x400px or higher
- **Aspect Ratio**: Square (1:1) for best results
- **Quality**: High quality, well-lit professional photos
- **Style**: Professional headshots with neutral backgrounds work best

### Technical Notes:
- Images will be automatically cropped to circular format
- The system includes fallback to initials if image fails to load
- Images should be optimized for web (under 500KB each)
- Use consistent lighting and style across all instructor photos

### Current Instructor Image Mapping:
1. **instructor-1.jpg** → Used for first instructor in both Instructors and Book components
2. **instructor-2.jpg** → Used for second instructor in both components
3. **instructor-3.jpg** → Used for third instructor in both components

To add more instructors, simply:
1. Add the image file (e.g., `instructor-4.jpg`)
2. Update the instructor data in both `src/components/Instructors.jsx` and `src/components/Book.jsx`
3. Set the `avatar` property to the correct image path