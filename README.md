# 🌏 Discover - Open source no personalized recommendation algorithm social media
A modern web application that helps you discover amazing links.  
Features include random link loading, app usage tracking, likes/dislikes functionality, and the ability to add new links.
We host the backend locally using reproducible containers. We have a frontend only fallback to maintain availability.

<img src="image2.png" alt="drawing" width="200rem"/>
<img src="image3.png" alt="drawing" width="200rem"/>
<img src="image1.png" alt="drawing" width="200rem"/>
<img src="image6.png" alt="drawing"/>
<img src="image7.png" alt="drawing"/>

## Avoid Implicit Personalized Recommendation Algorithms

A social media with no personalized recommendation algorithms. So no more echo chamber radicalization.

There are two ways to end personalized recommendation algorithms:

1. Block user data. No user data means no user personalization.
2. No recommendation algorithm. User data is not used for personalization.

Any of the two is sufficient. My discover link does both.

Discover something new everyday. Good mood and learning ahead! 

## Background 

It is like tiktok for web links.

Completely self reliant and you can share links with the whole world, upvote them, downvote them, and it shows these counts including visits. To prevent abuse, bad links are automatically removed if they get many downvotes that are more than 80% of total votes.

This is my contribution so you don't use personalized recommendation algorithms social media. Personalized recommendation algorithms are addictive, makes people show increasing tolerance for extreme content, makes people show withdrawal symptoms, and cause echo chamber radicalization. Personalized recommendation algorithms are digital drugs which would make personalized recommendation algorithms haram in Islam.
<a href="https://doi.org/10.1016/j.addbeh.2016.03.006" target="_blank" rel="noopener"
    title="Andreassen, C. S., Pallesen, S., & Griffiths, M. D. (2017). The relationships between addictive use of social media, narcissism, and self-esteem: Findings from a large national survey. Addictive Behaviors, 64, 287-293.">
    <sup>[1]</sup>
</a>
<a href="https://doi.org/10.3390/ijerph8093528" target="_blank" rel="noopener"
    title="Kuss, D. J., & Griffiths, M. D. (2011). Online social networking and addiction—A review of the psychological literature. International Journal of Environmental Research and Public Health, 8(9), 3528-3552.">
    <sup>[2]</sup>
</a>
<a href="https://doi.org/10.1145/3351095.3372879" target="_blank" rel="noopener"
    title="Ribeiro, M. H., Ottoni, R., West, R., Almeida, V. A. F., & Meira, W. (2020). Auditing radicalization pathways on YouTube. In Proceedings of the 2020 Conference on Fairness, Accountability, and Transparency (FAT* '20), 131-141.">
    <sup>[3]</sup>
</a>
<a href="https://doi.org/10.1073/pnas.2023301118" target="_blank" rel="noopener"
    title="Cinelli, M., De Francisci Morales, G., Galeazzi, A., Quattrociocchi, W., & Starnini, M. (2021). The echo chamber effect on social media. Proceedings of the National Academy of Sciences, 118(9), e2023301118.">
    <sup>[4]</sup>
</a>
                    
Let's go back to before 2005, before EdgeRank was released.

## Review links
```
(base) zeitgeist@zeitgeist-myai:~/Documents/github/discover$ ./backend/tools/reinitDb.sh
```

## Run frontend for local testing
```
npx serve . -l 44631
```

## Add LICENSE header to new file
```
python addLicenseHeader.py
```

# Learnings

1. The successful point of reference for the UI is StumbleUpon. If we just show the links without opening the links in previous and next buttons, the experience is not relaxing and fun for the user. We need to open the links on every previous, I'm feeling lucky, and next button presses. This will make the user explore the new content in every link and get encouragement to continue his/her exploration.
2. We have added the support for the user to browse his/her submitted but not yet approved links as well in local storage with option to download all the user submitted links in csv format so that the user does not have to rely on globally approved server links and to avoid any lost user data.