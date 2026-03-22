import { useParams } from 'react-router-dom'
import { deckService } from '@/services/deckService'
import { cardService } from '@/services/cardService'
import { useAsync } from '@/hooks/useAsync'
import { SkeletonCard } from '@/components/ui/LoadingState'
import DeckForm from './DeckForm'

export default function EditDeckPage() {
  const { id } = useParams<{ id: string }>()

  const { data: deck,  loading: deckLoading }  = useAsync(() => deckService.getById(id!), [id])
  const { data: cards, loading: cardsLoading } = useAsync(() => cardService.getByDeckId(id!), [id])

  if (deckLoading || cardsLoading) {
    return (
      <div className="space-y-4 max-w-3xl mx-auto">
        <SkeletonCard /><SkeletonCard />
      </div>
    )
  }

  return (
    <DeckForm
      mode="edit"
      initialDeck={deck ?? undefined}
      initialCards={cards ?? undefined}
    />
  )
}
