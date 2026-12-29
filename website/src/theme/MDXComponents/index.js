import OriginalComponents from '@theme-original/MDXComponents';
import {InterviewBankProgress, InterviewQuestionProgress} from '../../interviewQuestionProgress';
import {AiDirectoryCue, AiDirectoryList} from '../../aiDirectoryProgress';
import {LeadershipQuestionProgress, LeadershipReviewTarget} from '../../leadershipQuestionProgress';
import MarketingProgress from '../../MarketingProgress';
import SalesProgress from '../../SalesProgress';

export default {
  ...OriginalComponents,
  'interview-bank-progress': InterviewBankProgress,
  'interview-question-progress': InterviewQuestionProgress,
  'ai-directory-cue': AiDirectoryCue,
  'ai-directory-list': AiDirectoryList,
  'leadership-question-progress': LeadershipQuestionProgress,
  'leadership-review-target': LeadershipReviewTarget,
  'marketing-progress': MarketingProgress,
  'sales-progress': SalesProgress,
};
