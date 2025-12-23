<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PromptImprovementController extends Controller
{
    public function improve(Request $request)
    {
        $request->validate([
            'idea' => 'required|string|min:10|max:1000',
        ]);

        $originalIdea = $request->input('idea');
        $improvedPrompt = $this->enhancePrompt($originalIdea);

        return response()->json([
            'original' => $originalIdea,
            'improved' => $improvedPrompt,
        ]);
    }

    private function enhancePrompt(string $idea): string
    {
        // Analyze the input to extract key elements
        $analysis = $this->analyzeIdea($idea);
        
        // Build a structured, comprehensive prompt
        $sections = [];
        
        // Project Overview
        $sections[] = "**Project Overview**\n" . $analysis['overview'];
        
        // Core Features
        if (!empty($analysis['features'])) {
            $sections[] = "**Core Features**\n" . implode("\n", array_map(fn($f) => "- $f", $analysis['features']));
        }
        
        // Target Audience
        if ($analysis['audience']) {
            $sections[] = "**Target Audience**\n" . $analysis['audience'];
        }
        
        // Technical Requirements
        $sections[] = "**Technical Requirements**\n" . implode("\n", [
            "- Responsive design that works on mobile, tablet, and desktop",
            "- Modern, clean user interface",
            "- Fast loading times and optimized performance",
        ]);
        
        // Design Preferences
        if ($analysis['design_hints']) {
            $sections[] = "**Design Direction**\n" . $analysis['design_hints'];
        }
        
        // Additional Considerations
        $sections[] = "**Additional Considerations**\n" . implode("\n", [
            "- SEO-friendly structure",
            "- Accessible to users with disabilities (WCAG compliance)",
            "- Easy to maintain and update",
        ]);
        
        return implode("\n\n", $sections);
    }

    private function analyzeIdea(string $idea): array
    {
        $lowerIdea = strtolower($idea);
        
        // Extract features mentioned in the idea
        $features = $this->extractFeatures($idea);
        
        // Identify the type of website
        $websiteType = $this->identifyWebsiteType($lowerIdea);
        
        // Build a comprehensive overview
        $overview = $this->buildOverview($idea, $websiteType);
        
        // Identify target audience
        $audience = $this->identifyAudience($lowerIdea, $websiteType);
        
        // Extract design preferences
        $designHints = $this->extractDesignHints($lowerIdea);
        
        return [
            'overview' => $overview,
            'features' => $features,
            'audience' => $audience,
            'design_hints' => $designHints,
            'type' => $websiteType,
        ];
    }

    private function extractFeatures(string $idea): array
    {
        $features = [];
        $lowerIdea = strtolower($idea);
        
        // Common features mapping
        $featureKeywords = [
            'login' => 'User authentication and login system',
            'sign up' => 'User registration',
            'registration' => 'User registration',
            'payment' => 'Payment processing integration',
            'checkout' => 'Shopping cart and checkout system',
            'cart' => 'Shopping cart functionality',
            'blog' => 'Blog or content management system',
            'search' => 'Search functionality',
            'filter' => 'Advanced filtering options',
            'profile' => 'User profile pages',
            'dashboard' => 'User dashboard',
            'admin' => 'Admin panel for content management',
            'contact' => 'Contact form',
            'email' => 'Email notifications',
            'notification' => 'Real-time notifications',
            'chat' => 'Chat or messaging system',
            'comment' => 'Comment system',
            'review' => 'Review and rating system',
            'booking' => 'Booking or reservation system',
            'calendar' => 'Calendar integration',
            'map' => 'Interactive maps integration',
            'gallery' => 'Image or media gallery',
            'video' => 'Video content support',
            'social' => 'Social media integration',
            'share' => 'Social sharing functionality',
        ];
        
        foreach ($featureKeywords as $keyword => $feature) {
            if (str_contains($lowerIdea, $keyword)) {
                $features[] = $feature;
            }
        }
        
        // If no specific features found, add general ones based on website type
        if (empty($features)) {
            $features = [
                'Clean and intuitive navigation',
                'Content management system',
                'Contact functionality',
            ];
        }
        
        return array_unique($features);
    }

    private function identifyWebsiteType(string $lowerIdea): string
    {
        $types = [
            'e-commerce' => ['shop', 'store', 'ecommerce', 'e-commerce', 'buy', 'sell', 'product', 'cart'],
            'portfolio' => ['portfolio', 'showcase', 'work', 'projects', 'designer', 'artist'],
            'blog' => ['blog', 'article', 'post', 'news', 'magazine'],
            'business' => ['business', 'company', 'corporate', 'service', 'agency'],
            'educational' => ['course', 'learning', 'education', 'tutorial', 'school', 'training'],
            'social' => ['social', 'community', 'forum', 'network'],
            'booking' => ['booking', 'reservation', 'appointment', 'schedule'],
            'saas' => ['saas', 'app', 'platform', 'tool', 'software'],
        ];
        
        foreach ($types as $type => $keywords) {
            foreach ($keywords as $keyword) {
                if (str_contains($lowerIdea, $keyword)) {
                    return $type;
                }
            }
        }
        
        return 'general';
    }

    private function buildOverview(string $idea, string $type): string
    {
        // Capitalize and clean up the original idea
        $cleanIdea = ucfirst(trim($idea));
        if (!str_ends_with($cleanIdea, '.')) {
            $cleanIdea .= '.';
        }
        
        $typeDescriptions = [
            'e-commerce' => ' This e-commerce platform should provide a seamless shopping experience with intuitive product browsing, secure checkout, and order management.',
            'portfolio' => ' This portfolio website should beautifully showcase creative work with high-quality visuals and an engaging user experience.',
            'blog' => ' This blog platform should offer an excellent reading experience with easy content discovery and engagement features.',
            'business' => ' This business website should professionally present the company, its services, and build trust with potential clients.',
            'educational' => ' This educational platform should facilitate learning with well-organized content and interactive features.',
            'social' => ' This social platform should enable meaningful connections and interactions between users.',
            'booking' => ' This booking system should streamline the reservation process with clear availability and confirmation workflows.',
            'saas' => ' This SaaS application should solve user problems efficiently with an intuitive interface and reliable performance.',
            'general' => ' The website should be user-friendly, visually appealing, and achieve its core objectives effectively.',
        ];
        
        return $cleanIdea . $typeDescriptions[$type];
    }

    private function identifyAudience(string $lowerIdea, string $type): string
    {
        $audiences = [
            'e-commerce' => 'Online shoppers looking for [your product category], ranging from casual browsers to committed buyers',
            'portfolio' => 'Potential clients, recruiters, and collaborators interested in [your field] work',
            'blog' => 'Readers interested in [your topic], from casual visitors to dedicated followers',
            'business' => 'Potential customers, partners, and stakeholders seeking [your services/products]',
            'educational' => 'Students, learners, and professionals looking to gain knowledge in [your subject area]',
            'social' => 'Users seeking to connect with others who share [common interests/goals]',
            'booking' => 'Customers looking to book [services/appointments] with convenience and confidence',
            'saas' => 'Users and businesses looking for solutions to [specific problems your app solves]',
            'general' => 'Target audience tailored to your specific goals and offerings',
        ];
        
        return $audiences[$type];
    }

    private function extractDesignHints(string $lowerIdea): string
    {
        $hints = [];
        
        $styleKeywords = [
            'modern' => 'Contemporary design with clean lines and modern aesthetics',
            'minimal' => 'Minimalist approach focusing on simplicity and clarity',
            'professional' => 'Professional and polished appearance',
            'fun' => 'Playful and engaging visual style',
            'elegant' => 'Elegant and sophisticated design',
            'bold' => 'Bold and eye-catching visual elements',
            'clean' => 'Clean and uncluttered interface',
        ];
        
        foreach ($styleKeywords as $keyword => $description) {
            if (str_contains($lowerIdea, $keyword)) {
                $hints[] = $description;
            }
        }
        
        if (empty($hints)) {
            $hints[] = 'Modern, professional design that aligns with current web standards';
            $hints[] = 'Consistent visual hierarchy and typography';
            $hints[] = 'Thoughtful use of whitespace and visual balance';
        }
        
        return implode("\n- ", array_merge([''], array_unique($hints)));
    }
}
