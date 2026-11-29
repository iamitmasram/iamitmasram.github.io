'use client'

import { Button } from "@/components/ui/button"
import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Github, Moon, Sun } from "lucide-react"
import { useRouter } from 'next/navigation'
import { useDarkMode } from "@/lib/useDarkMode"
import Image from 'next/image'

interface OpenSourceEntry {
      date: string
      name: string
      location: string
      description: string
      tags: string[]
      sourceUrl?: string
      imageUrl?: string
}

const hackathons: OpenSourceEntry[] = [
      {
            date: "October 4th - 10th, 2024",
            name: "Global Hack Week: Open Source",
            location: "Remote",
            description: "I participated in the Global Hack Week: Open Source 2024, completing all of Auth0's challenges, including setting up an Auth0 account, starring an open-source project, implementing login/logout functionality, customizing the login box, and sharing my progress on social media. It was an incredible opportunity to dive deeper into Auth0's tools and contribute to open source, all while learning and building with a global community.",
            tags: [],
            sourceUrl: "https://github.com/Amitmasram/auth0-vite-app",
            imageUrl: "https://tse1.mm.bing.net/th?id=OIP.Z9sMcPgkxX1bt9VIbN9xSAAAAA&pid=Api&P=0&h=180"
      },

      {
            date: "October 11th - 13th, 2024",
            name: "Open Source Hackfest",
            location: "Online",
            description: "Built a Web3 mobile app utilizing decentralized smart contracts for secure real-time data communication.",
            tags: [],
            sourceUrl: "https://github.com/example/hack-the-north",
            imageUrl: "https://tse1.mm.bing.net/th?id=OIP.Z9sMcPgkxX1bt9VIbN9xSAAAAA&pid=Api&P=0&h=180"
      },
      {
            date: "October 1st - 10th Nov, 2024",
            name: "GSSoC 2024Extd",
            location: "Online",
            description: "participated and contributing to the various projects.",
            tags: [],
            sourceUrl: "https://github.com/example/hack-the-north",
            imageUrl: "https://user-images.githubusercontent.com/63473496/153487849-4f094c16-d21c-463e-9971-98a8af7ba372.png"
      },


]

export default function OpenSourcePage() {
      const router = useRouter()
      const { isDarkMode, toggleDarkMode } = useDarkMode()

      return (
            <div className={`min-h-screen ${isDarkMode ? 'bg-black text-gray-200' : 'bg-white text-gray-700'} transition-colors duration-300 p-8`}>
                  <div className="max-w-2xl mx-auto">
                        <div className="flex justify-between items-center mb-5">
                              <h1 className={`text-xl md:text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-black'}`}>Open Source Contributions</h1>
                        </div>
                        <p className={`text-[0.93rem] md:text-[1.035rem] mb-5 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                              Here are my contributions to various open source projects and events:
                        </p>
                        <hr className="w-full border-t border-gray-300 my-2" />

                        <div className="space-y-8">
                              {hackathons.map((hackathon, index) => (
                                    <div key={index} className="flex">
                                          <div className="flex-shrink-0 mr-4">
                                                <Avatar className="w-9 h-9 flex items-center justify-center overflow-hidden">
                                                      {hackathon.imageUrl ? (
                                                            //   <Image
                                                            //     src={hackathon.imageUrl}
                                                            //     alt={hackathon.name}
                                                            //     width={36}
                                                            //     height={36}
                                                            //     className="object-cover"
                                                            //   />
                                                            <span
                                                                  className={`-mt-1 md:-mt-1.5 text-[1rem] md:text-[1.1rem] select-none ${isDarkMode ? 'text-gray-400' : 'text-black-400'}`}
                                                                  style={{ lineHeight: '1', display: 'inline-block', transform: 'translateY(-8px)' }}
                                                            >
                                                                  ▪
                                                            </span>
                                                      ) : (
                                                            <span className="text-xl">{hackathon.name[0]}</span>
                                                      )}
                                                </Avatar>
                                          </div>
                                          <div className="flex-grow">
                                                <p className={`text-[11px] md:text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{hackathon.date}</p>
                                                <h2 className={`text-[14px] md:text-[15px] font-semibold ${isDarkMode ? 'text-white' : 'text-black'}`}>{hackathon.name}</h2>
                                                <p className={`text-[11px] md:text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{hackathon.location}</p>
                                                <p className={`text-[0.83rem] md:text-[0.93rem] text-white-600 mb-5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{hackathon.description}</p>
                                                <div className="mt-2 flex items-center space-x-2">
                                                      {hackathon.tags.map((tag, tagIndex) => (
                                                            <Badge key={tagIndex} variant="secondary">{tag}</Badge>
                                                      ))}
                                                      {hackathon.sourceUrl && (
                                                            <Button variant="outline" size="xs" asChild>
                                                                  <a href={hackathon.sourceUrl} target="_blank" rel="noopener noreferrer">
                                                                        <Github className="mr-2 h- w-4" />
                                                                        Source Code
                                                                  </a>
                                                            </Button>
                                                      )}
                                                </div>
                                          </div>
                                    </div>
                              ))}
                        </div>
                  </div>
            </div>
      )
}
