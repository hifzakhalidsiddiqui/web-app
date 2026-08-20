import pyttsx3
import wikipedia

assistant = pyttsx3.init()
SearchBar = input("what do you want to search on wikipedia? ")
SearchResult = wikipedia.summary(SearchBar, sentences=2)

print(SearchResult)

assistant.say(SearchResult)

assistant.runAndWait()
    