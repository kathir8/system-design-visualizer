# Stories on the way

One file for each topic that is not finished yet: the Writer's plan for the Builder. When the topic is DONE, its file is deleted.

The first line says how far it is. Only the main chat changes it, after the Writer made the file.

| State | Next |
|---|---|
| `State: written` | the Story checker reads it |
| `State: problems` | the Writer fixes the list at the end of the file |
| `State: passed` | the Builder builds it |
| `State: built` | the Final checker reviews it |
| `State: review problems` | the Builder fixes the list at the end of the file |

Before a story goes to the Story checker, `npm run story -- <topic>` must say READY. `npm test` runs the same test for all stories here.

The second line counts the rounds of the check that runs now: `Round: 1`.
