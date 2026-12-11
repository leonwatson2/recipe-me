import { FC } from "react";
import { SVG } from "../../assets/SvgElements";
import { useUserContext } from "../auth";
import { useDialogContext } from "@utils/contexts/dialog-context";

type ProfileButtonProps = {
  dialogRef?: React.RefObject<HTMLDialogElement>;
};
export const ProfileButton: FC<ProfileButtonProps> = ({ dialogRef }) => {
  const { googleUser } = useUserContext();
  const { setDialogOpen, isDialogOpen } = useDialogContext()
  //TODO: blur background on open const { setDialogOpen } = useDialogContext()
  return (
    <button
      className="my-auto"
      onClick={(e) => {
        const dialog = dialogRef?.current;
        if (!dialog) return;

        if (isDialogOpen) {
          dialog.close();
          setDialogOpen(false);
        } else {
           dialog.showModal();
          setDialogOpen(true);
        }
        e.stopPropagation();
      }}
    title={googleUser ? `${ googleUser.given_name } profile`:''}
    >
      {googleUser?.picture ? (
        <div className="rounded-full overflow-hidden">
          <img src={googleUser.picture} className="scale-75" />
        </div>
      ) : (
        <SVG
          title="profile"
          className="h-12 w-12 border-4 rounded-full"
          svgClassName="h-9"
        />
      )}
    </button>
  );
};
