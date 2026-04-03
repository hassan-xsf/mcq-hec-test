# Quiz Master - MCQ Practice Application

A modern, feature-rich multiple choice question (MCQ) practice application built with Next.js, React, and Tailwind CSS.

## Features

### 🎯 View All MCQs
- **Search Functionality**: Search questions by text or option content
- **Topic Filtering**: Filter questions by specific topics (7 different topics included)
- **Difficulty Filtering**: Sort by Easy, Medium, or Hard questions
- **Answer Toggle**: Show/hide answers with a single click
- **Expandable Details**: Click "Show Details" to see answer explanations
- **Question Cards**: Clean, organized card-based layout

### 📝 Attend MCQ Test
- **100 Questions**: Comprehensive test covering all topics
- **Weighted Distribution**: Questions automatically distributed based on topic weightage:
  - Computer Networks and Cloud Computing: 10%
  - Database and SQL: 15%
  - Data Structures: 20%
  - Operating Systems: 15%
  - Web Development: 15%
  - Software Engineering: 10%
  - Algorithms: 15%
- **No Time Limit**: Take as much time as you need
- **Question Navigation**: Jump between questions freely
- **Progress Tracking**: Visual indicator showing answered vs unanswered questions
- **Flexible Submission**: Review all answers before submitting

### 📊 Detailed Results & Analytics
- **Overall Performance**: Score percentage and breakdown
- **Accuracy by Difficulty**: See how you performed on Easy, Medium, and Hard questions
- **Accuracy by Topic**: Detailed performance for each topic
- **Time Metrics**: Total time spent and average time per question
- **Question Review**: See your answers vs correct answers for each question
- **Performance Rating**: Excellent, Good, or Needs Improvement

## File Structure

```
public/
├── data/
│   └── mcqs.json          # MCQ database with questions and metadata
components/
├── home-page.tsx          # Landing page with navigation
├── view-mcqs.tsx          # Browse and filter MCQs interface
├── attend-test.tsx        # Test setup and orchestration
├── test-interface.tsx     # Active test taking interface
├── test-results.tsx       # Results and analytics display
└── ui/                    # shadcn/ui components
app/
├── layout.tsx             # Root layout
├── page.tsx               # Main entry point
└── globals.css            # Global styles and theme
```

## Technology Stack

- **Framework**: Next.js 16.2.0
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4.2.0
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone or download the project
2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## MCQ Data Format

The MCQ data is stored in `public/data/mcqs.json` with the following structure:

```json
{
  "topics": [
    {
      "name": "Topic Name",
      "weightage": 10
    }
  ],
  "questions": [
    {
      "id": "Q1",
      "topic": "Topic Name",
      "question": "Question text here?",
      "options": {
        "a": "Option A",
        "b": "Option B",
        "c": "Option C",
        "d": "Option D"
      },
      "answer": "b",
      "difficulty": "Easy|Medium|Hard"
    }
  ]
}
```

## Customization

### Adding More Questions
1. Edit `public/data/mcqs.json`
2. Add new questions following the format above
3. Refresh the application

### Changing Topic Weightages
1. Update the `weightage` values in the `topics` array in `public/data/mcqs.json`
2. Weightages should represent percentages and total 100
3. Test questions will be distributed according to these weightages

### Styling
The application uses Tailwind CSS with a dark theme. You can customize colors by:
1. Modifying the theme in `tailwind.config.ts`
2. Updating CSS variables in `app/globals.css`
3. Adjusting component styles in individual component files

## Features Highlights

### ✨ Modern UI
- Dark theme with gradient backgrounds
- Smooth transitions and hover effects
- Responsive design for mobile and desktop
- Clean typography and spacing

### 🎮 User Experience
- Intuitive navigation between pages
- Real-time filtering and search
- Instant visual feedback on selections
- Easy question navigation during tests

### 📈 Analytics
- Score percentage calculation
- Performance by topic breakdown
- Performance by difficulty breakdown
- Time metrics and averages
- Visual progress indicators

### 🔄 Flexible Testing
- Free navigation between questions
- No forced sequence
- Review answers before submission
- Retake tests with the same questions
- View detailed explanations for missed questions

## Future Enhancements

Potential features for future versions:
- User authentication and progress tracking
- Question categories and sub-topics
- Bookmarking favorite questions
- Custom test configurations
- Performance history and trends
- Export results as PDF
- Admin dashboard for adding questions
- Multiple test modes (timed, practice, etc.)

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please refer to the project documentation or create an issue in the repository.

---

Built with ❤️ using Next.js and React
